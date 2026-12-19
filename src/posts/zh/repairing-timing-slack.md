---
title: "修补时序余量"
description: "PPE-1 V9.2 的 Hold 余量是 −0.119 ns。为了弄懂 old2 到底要留住哪个数，我和 AI 从 50 ns 那一拍查到延迟单元里的八只晶体管，又把 OpenROAD 的修复跑了两遍。"
date: 2026-12-18
category: 物理设计
tags: [OpenROAD]
draft: false
---

PPE-1 V9.2 跑完时钟树综合，我在报告里看到 `old1` 到 `old2` 这条路径的 **Hold 余量是 −0.119 ns**。

我把报错的地方抄了下来。最后一行的 `VIOLATED` 我看懂了。没看懂的是，明明波形里每一拍的数都对，芯片怎么还会差这 0.119 ns？

```text
Startpoint: _56079_
Endpoint:   _56075_
Path Type:  min

 0.594892   data arrival time
 0.713850   data required time
-0.118958   slack (VIOLATED)
```

我问 AI，这种情况是不是加个 Buffer 就行？等我们在 OpenROAD 里找到那段线，我又多了一个问题。第一颗加完，报告就已经写着 `MET`，最终版图里怎么还有第二颗？

这两颗都是 OpenROAD 在实现过程中自动加的。我和 AI 做的是翻出修复前后的存档，重新跑检查，再把其中一次修复拆开做对照。要讲清楚它究竟修了什么，得先把波形停在 **50 ns**。

## 50 ns 这一拍，为什么 old2 要存一个已经消失的 1？

这是我的[输入滤波器](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/ppe_sample_filter.v#L12-L29)。它接在输入同步器后面。滤波打开时，连续四次采样都为高才认高，都为低才认低，中间有分歧就沿用之前的结果。所以除了眼前的 `sampled`，还得记得前三次读到了什么。

下面只抄时钟上升沿、复位已解除时的四行。

```verilog
old1 <= sampled;
old2 <= old1;
old3 <= old2;
held <= qualified;
```

`held` 存着滤波结果。它的名字和这次报错的 Hold 很像，先把它放在一边。我们给第 0 位送一个脉冲，看看这个 1 能走到哪里。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/pulse.png" style="display:block"><img src="/images/repairing-timing-slack/pulse.png" alt="输入从 20 到 40 ns 为高，old1、old2、old3 依次在 30、50、70 ns 变高" width="1560" height="614" loading="eager" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 1　先用手遮住 B 右边。看黄色区间，输入已经是 0，old1 还是 1。文中图片都可以点开放大。</figcaption></figure>

A 点是 30 ns，`old1` 采到了 1。到 40 ns，输入回到 0。此时还没有下一个上升沿，所以到 45 ns 去读，`old1` 里依旧是 1。

现在看 B 点。如果按读普通程序的习惯，第一行给 `old1` 赋了 0，第二行再去读它，`old2` 岂不也读到 0？那图里 B 到 C 之间的高电平从哪儿来的？

关键在 `<=`。这里用的是非阻塞赋值。上升沿触发时，各行先取右边的值，左边的寄存器随后才更新。于是第一行读到 `sampled = 0`，第二行读到的仍是 `old1 = 1`。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/edge.svg" style="display:block"><img src="/images/repairing-timing-slack/edge.svg" alt="B 沿前 old1 的 D 为 0、Q 为 1，old2 的 D 为 1、Q 为 0。更新后 old1 的 Q 为 0，old2 的 Q 为 1" width="760" height="328" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 2　把上排 old2 的 D 和下排 old2 的 Q 对着看。绿色的 1 留下来了。上下两排表示理想 RTL 在 B 沿前后稳定下来的状态，省略了复位逻辑。</figcaption></figure>

把一个寄存器的一位拆开看，就是一个 D 触发器。D 是现在送进来的数，Q 是它上一次记下的数。沿过后，Q 更新。接下来就算 D 又变了，Q 也要等下一次采样才跟着更新。所以 B 之后，`old2.D` 可以是 0，`old2.Q` 却要一直保持 1，直到 C 点的 70 ns。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/v92-registers.png" style="display:block"><img src="/images/repairing-timing-slack/v92-registers.png" alt="Yosys 电路图下排的两级触发器和共用时钟，上排为滤波状态" width="1406" height="434" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 3　在 Yosys 图里找下面一排的 Q 和下一级的 D。蓝线把同一个时钟送给它们。沿这条数据路径，我们在布局中找到了对应的两个实例。</figcaption></figure>

可硅片上没有一个东西负责“等所有右边都读完”。触发器内部靠时钟控制数据通路，再靠反馈维持已经存下的电平。时钟翻转时，内部的开关要切换，节点的电压也要稳定下来。**如果新来的 0 趁这次采样还没完成就闯进来，原来那个 1 还能不能稳稳地存进去？** 这才是我想查的事。

## 0 已经比时钟晚到了，为什么还早了 119 ps？

还是看 B 点。为了让 `old2` 采到 1，先要让 **1 来得够早**，这叫建立时间（Setup）。随后还得让 **0 别来得太早**，这叫保持时间（Hold）。采样附近如果变化得太近，触发器可能采错，也可能花更久才稳定。负余量表示在这组条件下无法保证可靠采样，光看它推不出哪一拍一定出错。

PPE-1 的时钟是 50 MHz，一拍 20 ns。从 A 送出 1 到 B 接住它，可以用到这一拍的时间。可 B 送出 0、B 接住之前的 1，用的是**同一个沿**。即使把 C 推迟到 90 ns，B 附近这两件事的先后也没变。

我和 AI 在 [时钟树之后的完整报告](/images/repairing-timing-slack/hold-before.txt)里找到了 `engine[1]` 第 0 路的两个实例。`_56079_` 是 `old1`，`_56075_` 是 `old2`。后面每次都查这两个编号。如果一直点“最差路径”，第一轮修完就可能跳到别的寄存器去了。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-37.png" style="display:block"><img src="/images/repairing-timing-slack/placed-37.png" alt="修复前绿色 old1、紫色逻辑门和红色 old2 的摆放位置" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 4　绿色发出数据，红色接收。中间的紫色小门处理同步复位，正常传数时让这一路的值通过。这一阶段只有布局，线的延迟还要估算。</figcaption></figure>

报告写着 `min`，我们在找新数据**最快**能跑多快。这次选了快速工艺角，电压 1.32 V，温度 −40 °C。把时钟源的这个上升沿当成 0，单位换成皮秒（1 ns = 1,000 ps）。这张图把 B 附近的一小段时间单独放大了。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/race-zh.svg" style="display:block"><img src="/images/repairing-timing-slack/race-zh.svg" alt="old1 时钟在 442.230 ps 到达，old2 时钟在 510.311 ps 到达，数据在 594.892 ps 到达，要求为 713.850 ps" width="760" height="320" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 5　蓝点是同一个沿到达两个触发器的时刻。红点是新数据，绿点是本次检查允许它变化的最早时刻。横轴是 STA 相对时间，数值来自报告。</figcaption></figure>

**先顺着数据走。** 时钟信号要沿着一棵由导线和缓冲器组成的时钟树分到各处。到 `old1.CLK` 时已经过了 442.230 ps。触发器又用了 110.490 ps 才让 Q 变低，这一段叫 Clock-to-Q。再经过紫色小门和连线，`old2.D` 在 **594.892 ps** 变低。

**再顺着接收端的时钟走。** 同一个沿在 510.311 ps 才到 `old2.CLK`，比发端晚了 68.081 ps，这就是这对触发器在本次分析中的时钟偏斜。发端已经开始换数据，收端才等到时钟。原本从发端时钟算起有 152.662 ps 的路程，留给收端的只剩 **594.892 − 510.311 = 84.581 ps**。

算到这里我又卡住了。明明还剩 84.581 ps，怎么会是负数？把报告往下多读三行，才发现我一直拿接收端的时钟时刻当作了允许数据变化的时刻。

```text
 510.311 ps    old2.CLK
+250.000 ps    clock uncertainty
 −25.579 ps    clock reconvergence pessimism
 −20.883 ps    library hold time
───────────
 713.850 ps    data required time
```

- **加的 250 ps 是工程里预留的量。** 约束文件里写着 `set_clock_uncertainty 0.2500 clk`。时钟沿的位置可能有偏差，分析时先把这部分时间留出来。这次没有测出一段 250 ps 的抖动。
- **减的 25.579 ps 来自两边共用的那段时钟树。** 为了检查最坏情况，分析会让发端尽量早、收端尽量晚。顺着报告往上找，前面几级其实经过同一批缓冲器。同一个沿穿过同一段线路，不能既取最快又取最慢。工具把重复算进去的悲观量扣了回来。
- **最后的 −20.883 ps 才是库里这只触发器在当前条件下的 Hold 要求。** 库以外部 D 和 CLK 引脚的电压越过参考值为计时点。它们从引脚走到内部采样节点还各有一段延迟，所以换算到外部，边界可以落在时钟参考点之前。这里的负号本身没有报错。

合计约 713.850 ps，末位会受报告逐行舍入影响。现在把刚才的 84.581 ps 和真正需要的 **713.850 − 510.311 = 203.539 ps** 放在一起，缺口就出来了。

**Hold 余量 = 新数据最早到达时刻 − 允许它变化的最早时刻 = 594.892 − 713.850 = −118.958 ps。**

我想保住 B 点的 1，又不能让整个协议引擎多等一拍。那就沿着 0 过来的路找一个办法，让它晚一点到。

## Buffer 输入输出都一样，为什么能让 0 晚一点到？

先把一个 0 拆开看。电路里它对应一段较低的电压。要把一根原本为高的线变低，得把线上存着的电荷放掉。线和附近的导体之间隔着绝缘材料，下一只晶体管的栅极也要充放电。电路图上即使没画电容，这些地方照样会储存电荷。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/inverter.svg" style="display:block"><img src="/images/repairing-timing-slack/inverter.svg" alt="CMOS 反相器左图由 PMOS 充电，右图由 NMOS 放电，C 是输出等效负载" width="760" height="346" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 6　看右图。输入 A 变高，下方的 NMOS 导通，输出 Y 上的电荷经它流向 VSS。图里的 C 合并表示连线、器件和下一级输入的电容。</figcaption></figure>

上面这对管子组成一个反相器。输入低时，上面的 PMOS 导通，电源 VDD 给输出充电，输出变高。输入高时，下面的 NMOS 导通，输出往 VSS 放电，输出变低。这就实现了 0 变 1、1 变 0。

充放电要多久？让电容 C 上的电压改变 ΔV，需要搬动的电荷量是 `ΔQ = C × ΔV`。管子能提供的电流有限。拿平均电流 I 粗算，`Δt ≈ C × ΔV / I`。同一只管子带的负载越大，改变电压就越费时间。下一只门要等输入电压变到足以让它翻转，**门延迟就这样产生了**。

把两个反相器首尾相接试试。输入从 1 变 0，中间节点得先从 0 充到高电平，第二级才会把输出从高电平放到低电平。两次取反，输出又是 0，充放电花掉的时间却不会抵消。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/buffer-cmos.svg" style="display:block"><img src="/images/repairing-timing-slack/buffer-cmos.svg" alt="IHP buf_1 的两个反相器共四只晶体管，输入为 1 时内部节点为 0，输出为 1" width="760" height="353" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 7　普通 Buffer 的晶体管连接。图中绿色表示输入为 1、各处稳定后导通的管子。输入变成 0 时，换另外两只管子导通。</figcaption></figure>

我本来以为在版图里会找到上面这样的四只管子。点开 OpenROAD 的 Inspector，型号却是 `sg13cmos5l_dlygate4sd3_1`。把 IHP 库里的[普通 Buffer](https://github.com/IHP-GmbH/IHP-Open-PDK/blob/e73adb4045731ddec21634146d536380057f6a26/ihp-sg13cmos5l/libs.ref/sg13cmos5l_stdcell/spice/sg13cmos5l_stdcell.spice#L194-L199)和[这颗延迟单元](https://github.com/IHP-GmbH/IHP-Open-PDK/blob/e73adb4045731ddec21634146d536380057f6a26/ihp-sg13cmos5l/libs.ref/sg13cmos5l_stdcell/spice/sg13cmos5l_stdcell.spice#L520-L529)放在一起读，后者的晶体管网表足足有八行。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/delay-cmos.svg" style="display:block"><img src="/images/repairing-timing-slack/delay-cmos.svg" alt="实际延迟单元的四级 CMOS 反相器，依次连接 A、net1、net2、net3 和 X" width="760" height="353" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 8　沿中线从左往右读。每一列是一对管子。A 从 1 变成 0 时，net1 上升、net2 下降、net3 上升，最后 X 才下降。图中标的是变化前的值。</figcaption></figure>

这里有个可以自己核对的细节。第一级和最后一级的栅长是 130 nm，中间两级却都是 500 nm。我让 AI 从最终的 GDS 里把这颗单元单独取出来，想看看这两个数在版图上长什么样。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/cell-layers.png" style="display:block"><img src="/images/repairing-timing-slack/cell-layers.png" alt="KLayout 显示延迟单元的有源区、栅、接触孔和 Metal1" width="680" height="644" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 9　这颗单元在 OpenROAD 里占 4.32 × 3.78 µm。KLayout 里多了不少小方块和曲折的金属。先关掉接触孔和金属，就容易数了。</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/channels.svg" style="display:block"><img src="/images/repairing-timing-slack/channels.svg" alt="最终 GDS 的有源区与多晶硅栅相交形成八处沟道，中央两列沿水平方向更宽" width="760" height="660" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 10　按 GDS 几何重绘。绿色是有源区，黄色是多晶硅，红色标出两者交叠处。上下各四处，和上一张电路图的 P0 到 P3、N0 到 N3 一一对应。</figcaption></figure>

看第二列红块。这里电流在源漏之间横向走，所以**左右量出来的 500 nm 叫栅长 L**。上下方向才是沟道宽度 W。固定其他条件，沟道拉长通常会减弱驱动，也会改变栅电容。再加上多出来的两级，这种单元就能在很小的范围内引入延迟。

不过拿尺子量出 500 nm，算不出它一定会慢多少皮秒。还要知道谁在推它、输入电压变得多快、它后面带着多大的负载。工程上用标准单元库里按这些条件测算好的延迟表，再配上这次布线的电阻、电容去算。

## 加完第一颗已经过了，为什么还要加第二颗？

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-39.png" style="display:block"><img src="/images/repairing-timing-slack/placed-39.png" alt="第一次修复后青色 hold15684 出现在紫色门旁边" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 11　和图 4 同一块地方。紫色门挪了位置，旁边多出青色的 hold15684。</figcaption></figure>

[第一次修完的报告](/images/repairing-timing-slack/hold-after.txt)里，`hold15684/X` 那一行的增量是 241.939 ps。新数据到达时间变成了 831.592 ps，要求时间变成了 714.129 ps。相减是 **+117.463 ps**。这一次确实过了。

于是我让 AI 在最终版图里帮我把它找出来。放大之后，左边紧贴着一颗同样大小的 `hold19641`。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/path-view.png" style="display:block"><img src="/images/repairing-timing-slack/path-view.png" alt="OpenROAD 选中右边的 hold15684，左边紧邻 hold19641" width="1184" height="646" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 12　右边那颗先放进去。后来加的在左边，数据反而先经过它。</figcaption></figure>

一开始最值得查的是，布线后是不是又变负了？我们调出第 46 步动手之前的记录，只看同一对触发器。

```text
第一次修完      831.592 − 714.129 = +117.463 ps
全局布线后      879.072 − 771.203 = +107.869 ps
```

全局布线先给各条线规划大致走向，有了更具体的长度和负载估计，数据晚到 47.480 ps，接收端的要求却往后移了 57.074 ps。余量少了 9.594 ps，**仍然为正**。

再翻[工程配置](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/config.json#L2-L8)，两个只差几个字母的参数并排写着。

```json
{
  "PL_RESIZER_HOLD_SLACK_MARGIN": 0.10,
  "GRT_RESIZER_HOLD_SLACK_MARGIN": 0.12
}
```

布局阶段希望修完还剩 100 ps，全局布线阶段希望剩 120 ps。报告里写 `MET` 只要过零。到了第二轮，工具用 120 ps 去衡量这条路径，还差 **12.131 ps**。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/slack-zh.svg" style="display:block"><img src="/images/repairing-timing-slack/slack-zh.svg" alt="同一对触发器五次快速角 Hold 检查，第三次余量为正但没达到目标" width="760" height="388" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 13　看第三行橙条的右端。它已经过了零点，距离 120 ps 的小竖线还差一点。</figcaption></figure>

还有一种可能。这根线分了叉，会不会是另一头也急着要修？我们查了通往 `held` 的那支，修复前还有 +386.732 ps。为了弄清目标值到底起了多大作用，我和 AI 从同一个输入数据库把这一步重跑两遍，只改 [OpenROAD 的 `-hold_margin`](https://openroad.readthedocs.io/en/latest/main/openroad/rsz/README.html#repair-timing)。

**设成 0.10 ns**，工具留下原来那一颗，余量 +107.869 ps。**恢复 0.12 ns**，工具在原来的单元前面插入 `hold19641`，当场复查是 +348.651 ps。

这就解释了第二颗是怎么来的。只差 12 ps，一加却多出约 241 ps，因为工具能放进去的是库里一整颗单元，接上去还会改变前后的负载。100 ps 那组到这里就停了，没走完详细布线，所以我还不能说删掉第二颗也能交付。

## 版图里已经有两颗了，为什么还要重算？

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/all.png" style="display:block"><img src="/images/repairing-timing-slack/all.png" alt="OpenROAD 中这块区域的全部网络，多层金属线和电源线交叠" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 14　这是我最初看不懂的画面。从中间随便挑一条横线，很难判断它究竟接到了谁。</figcaption></figure>

要知道延迟单元后面究竟挂了什么，得先把线跟完。我把无关的网络关掉，只留下这条路径。下面这张图建议点开，从左下角出发。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/route.png" style="display:block"><img src="/images/repairing-timing-slack/route.png" alt="左下方 old1 通往黄色和青色延迟单元，再折返紫色门进入上方 old2，右下方另有分支" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 15　绿色 old1.Q → 黄色 hold19641 → 青色 hold15684 → 紫色门 → 红色 old2.D。右下角那支也会给这条网增加负载。</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/detail.png" style="display:block"><img src="/images/repairing-timing-slack/detail.png" alt="相邻两颗延迟单元的输入 A、输出 X 和重叠的水平走线" width="1280" height="612" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 16　找黄色单元的 X，再找青色单元的 A。两者挨得很近。那根横穿两个单元的长线又是谁的？</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal2.png" style="display:block"><img src="/images/repairing-timing-slack/metal2.png" alt="Metal2 上两个延迟单元中间的一截横线" width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 17　单看 Metal2。两颗之间的 net19640 只横走了 0.96 µm。紫色门的输出也经这一层向上去 old2.D。</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal3.png" style="display:block"><img src="/images/repairing-timing-slack/metal3.png" alt="Metal3 上的输出走线从右边的延迟单元折回左边逻辑门" width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 18　切到 Metal3。长线属于第二颗的输出 net15683，向左走了 8.64 µm 才回到紫色门的 B_N 引脚。</figcaption></figure>

金属层之间夹着绝缘材料。从上往下看，两根线叠在一起也可以各走各的。要换层，就要在绝缘层里开孔并填入导电材料。单元内把有源区或栅接上第一层金属的叫接触孔（Contact）。金属层之间用的是过孔（Via）。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/via-stack.svg" style="display:block"><img src="/images/repairing-timing-slack/via-stack.svg" alt="最终 GDS 同一位置分层显示 Metal1、Metal2、Metal3，Via1 和 Via2 上下对齐" width="760" height="365" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 19　在 hold15684.X 附近截取同一片 GDS。三个黄色方框标的是同一个平面位置，实际有两个 190 nm × 190 nm 的孔。中心坐标为 (1294.080, 345.660) µm。</figcaption></figure>

从左图的 Metal1 出发，经过 Via1 到中图的 Metal2，再沿着同一位置的 Via2 上到右图的 Metal3。到这里，终于能顺着那条长横线往左走了。

回头看图 15 右下角的分叉。第一颗的输出只接第二颗的输入，第二颗却要同时带两个输入。最终报告里有一列叫 `Fanout`（扇出），数的就是一个输出要带几个接收端。顺着两个 X 引脚往旁边读，果然分别是 1 和 2。

这段折返的金属有电阻，和旁边的导体之间有电容，过孔也有电阻。还记得反相器输出端画的那个 C 吗？现在可以在版图上指给人看，其中一部分就来自这根长线。详细布线完成后，工具把这些实际几何对应的寄生电阻、电容提取到 SPEF 文件里。我们用它配上门级网表、时序库和约束，重新跑了静态时序分析（STA）。

[最终快速角 Hold 报告](/images/repairing-timing-slack/hold-fast.txt)里有这样几行，单位换回 ns。

```text
                      Delay       Time
hold19641/X         0.229998   0.996050
hold15684/X         0.253173   1.249285
_37114_/Y           0.047081   1.296774
_56075_/D           0.000071   1.296844

arrival                        1.296844
required                       0.971348
slack                         +0.325496
```

`Delay` 是走这一小段花的时间，`Time` 是累计时间。同型号的两颗单元，一颗用了 229.998 ps，另一颗用了 253.173 ps。

再往左读 `Cap` 列。第一颗输出的负载电容是 0.001635 pF，第二颗是 0.009668 pF，差了将近六倍。可延迟只差了 23.175 ps。为什么？外面的长线挂在最后一级，单元内部还有前三次翻转，两颗的输入边沿也不一样。拿外部电容的比值去乘整颗单元的延迟，就把前面三级也一起乘进去了。

最后相减，**Hold 余量是 +325.496 ps**。还欠一次检查。我们费了这么大劲把 0 拖住，到了 C 点，`old2` 总得按时收到这个 0 吧？

这就要查[慢速角的 Setup](/images/repairing-timing-slack/setup-slow.txt)。这回找数据最晚什么时候到，用最晚允许到达时间减去它。第二颗加进去之前，Setup 余量是 +18.402075 ns，加完当时是 +17.798779 ns，花掉了约 603 ps。最终布线后还剩 **+17.796852 ns**。这条短路径有这个余地。全设计最紧的 Setup 却只有 +0.963682 ns，最紧的 Hold 是 +104.905 ps，都在别处。

如果下次碰上的是 Setup 为负，我会先沿 `Delay` 那一列往回找。若是一串逻辑门拖得太久，就得考虑简化逻辑，或者确认协议能不能容纳多一级流水。若是一个小门带着一根长线和一大片负载，把负载分给几个 Buffer，前一级反而可能更快。到底有没有变快，要把新增的门延迟也算进去。修 Hold 时也得看分叉，另一支的 Setup 如果很紧，就尽量在分叉后只延迟需要修的那支。

现在我再看 B 到 C 之间那一小段高电平，终于能说清这两颗单元在做什么了。**B 点，先让 `old2` 安稳地记住 1。等到 C 点，那个被我们故意拖慢的 0，也得赶得上。**

---

### 复查这条路径

这次用的是 [PPE-1 V9.2](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/3c671b47cf485643a6b260785a54736c1c2e926e) 的 Tiny Tapeout IHP / LibreLane Classic 实现，早期步骤沿用了这一版共用的布局检查点。波形来自独立模块的零延迟仿真，皮秒数来自静态分析，尚无回片测量。下次换一版网表，实例编号可能会变。

在 OpenROAD 或 OpenSTA 载入对应的时序库、网表、约束和寄生参数后，我用下面的命令把两个方向的检查都打出来。`min` 查 Hold，`max` 查 Setup。展开时钟路径，就能看到开头那 68.081 ps 的偏斜从哪里来。

```tcl
foreach kind {min max} {
    report_checks -from [get_pins _56079_/CLK] \
        -to [get_pins _56075_/D] -path_delay $kind \
        -format full_clock_expanded -digits 6
}
```

[下载这次复查的 36 条记录（CSV）](/images/repairing-timing-slack/path.csv)。`38`、`40` 是第一次修复前后，`before`、`immediate` 是第二次修复前后，`control-after` 是 100 ps 对照，`final` 是详细布线并提取寄生参数之后。每组都保留了三个工艺角的两种检查。
