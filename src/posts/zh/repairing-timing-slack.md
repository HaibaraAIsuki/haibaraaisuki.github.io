---
title: "修补时序余量"
description: "PPE-1 V9.2 的一条短路径已经通过 Hold 检查，为什么最终版图里又多了一个缓冲器？从 RTL 波形追到两层金属线，再把 OpenROAD 的修复目标从 120 ps 改回 100 ps 做一次对照。"
date: 2026-12-18
category: 物理设计
draft: false
---

我在 OpenROAD 里找一个叫 `hold15684` 的延迟单元。第一次修复后，它已经把一条路径的保持时间余量从 **−118.958 ps 拉到了 +117.463 ps**。可我放大最终版图，发现它左边又紧挨着一个同型号的单元，叫 `hold19641`。

既然第一次就通过了，第二个是给谁加的？

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/path-view.png" style="display:block"><img src="/images/repairing-timing-slack/path-view.png" alt="OpenROAD 选中 hold15684，右侧 Inspector 列出单元型号、位置和尺寸" width="1184" height="646" loading="eager" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 1　选中右边的 hold15684。左边的 hold19641 后来才出现。文中的版图都可以点击放大。</figcaption></figure>

我沿着同一对触发器，把时钟树综合、全局布线和最终寄生参数提取后的报告重新算了一遍。最有用的线索是第二次修复前的 **+107.869 ps**。它大于零，却比这一轮的优化目标少了 **12.131 ps**。

## 一行 RTL 里的两次采样

[PPE-1 V9.2](https://github.com/HaibaraAIsuki/ttihp-verilog-template/tree/3c671b47cf485643a6b260785a54736c1c2e926e) 是我做的可编程协议引擎，目标时钟 50 MHz，周期 20 ns。这次用的是 Tiny Tapeout IHP 的 LibreLane Classic 流程。下面这几行来自[输入滤波器](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/ppe_sample_filter.v#L12-L29)，只摘出复位解除后的部分。

```verilog
old1 <= sampled;
old2 <= old1;
old3 <= old2;
held <= qualified;
```

先只看 `old2 <= old1`。在同一个时钟上升沿，`old1` 采入新的输入，`old2` 要拿到 **更新之前** 的 `old1`。为了看清这件事，我把四位信号中的第 0 位单独画了出来。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/v92-registers.png" style="display:block"><img src="/images/repairing-timing-slack/v92-registers.png" alt="Yosys 生成的第 0 位触发器电路，old1 的 Q 端连向 old2 的 D 端" width="1406" height="434" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 2　沿下面一排看。D 接收数据，Q 保存数据，蓝线是共用的时钟。上方的 held 另存滤波结果。</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/pulse.png" style="display:block"><img src="/images/repairing-timing-slack/pulse.png" alt="仿真波形中，40 ns 时输入变低，old1 保持到 50 ns，随后 old2 变高" width="1560" height="614" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 3　用测试脉冲跑出的零延迟仿真。黄色区间内输入已回到 0，old1 还保留着 1。</figcaption></figure>

在 B 点，也就是 50 ns，`old2` 要接住 1，`old1` 同时准备把输出换成 0。硅片上时钟到达两处可能有先后，新数据也需要时间才能跑到下一级。接收端要能可靠地记住这个 1，就有两个时间要求。

- **Setup（建立时间）** 关心要采的值来得够不够早。余量等于最晚允许到达时间减去数据实际到达时间。
- **Hold（保持时间）** 关心下一份数据会不会太早覆盖它。余量等于新数据实际到达时间减去最早允许到达时间。

仿真波形能看出应该采到哪个值。要知道物理上还差多少皮秒，就要看静态时序分析（STA）。

## 第一次修复，补上缺的 119 ps

我在引擎 `engine[1]` 的第 0 路找到了这对触发器。发送端是 `_56079_`，接收端是 `_56075_`。后面每次都按这两个实例筛选报告。只比较每一轮的最差路径，很可能中途就换了对象。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-37.png" style="display:block"><img src="/images/repairing-timing-slack/placed-37.png" alt="时钟树完成后的布局，绿色 old1、紫色逻辑门和红色 old2 之间尚无延迟单元" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 4　时钟树综合完成。图中只显示单元位置，这时还没有详细布线。</figcaption></figure>

快速角下，新数据在 0.594892 ns 到达，接收端要求它最早在 0.713850 ns 到达。以同一个时钟参考点计算，差值为 **−0.118958 ns**，即 −118.958 ps。这里的 20 ns 时钟周期帮不上忙。Hold 检查的是同一个有效沿附近的变化，把下一拍推迟，解决不了这一拍的问题。

OpenROAD 在数据线上加了一颗专用延迟单元 `sg13cmos5l_dlygate4sd3_1`。它保持逻辑值不变，让变化晚一点传过去。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-39.png" style="display:block"><img src="/images/repairing-timing-slack/placed-39.png" alt="相同版图范围内新增青色 hold15684，旁边的逻辑门向左移" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 5　第一次修复后的同一块区域。青色单元占了原来逻辑门旁边的位置。</figcaption></figure>

再算一次，数据到达时间变成 0.831592 ns，要求时间变成 0.714129 ns。两者相减，余量是 **+117.463 ps**。这一轮要求预留 100 ps，已经够了。

## 为什么又加了一颗

[项目配置](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/config.json#L2-L8)里有两个容易看成一回事的参数，单位是 ns。

```json
{
  "PL_RESIZER_HOLD_SLACK_MARGIN": 0.1,
  "GRT_RESIZER_HOLD_SLACK_MARGIN": 0.12
}
```

第一次调整使用布局估计值，目标是 100 ps。全局布线之后，工具有了更具体的走线路径，重新估计电阻和电容，目标也提高到 120 ps。这里发生了两个变化。

**第一，数据到达时间和要求时间移动的幅度不同。** 数据到达时间从 0.831592 增至 0.879072 ns，晚了 47.480 ps。接收端的要求时间从 0.714129 增至 0.771203 ns，往后移了 57.074 ps。后者多移了 9.594 ps，正好是这条路径损失的余量。

**第二，检查通过和达到优化目标有两个不同的门槛。** 新余量是 +107.869 ps，报告会写 `MET`。但按这一轮的目标算，107.869 − 120 = **−12.131 ps**。工具还会继续修。

从第 46 步的日志里可以直接读出这次修复的参数。时间单位跟随这个工程的设置，1 ns 等于 1,000 ps。

```tcl
repair_timing -verbose -hold -setup_margin 0.25 \
    -hold_margin 0.12 -max_buffer_percent 50.0
```

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/slack-zh.svg" style="display:block"><img src="/images/repairing-timing-slack/slack-zh.svg" alt="同一条路径的五次快速角 Hold 余量，第二次修复前为正但低于 120 ps 目标" width="760" height="388" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 6　第三行的橙色条越过了零点，还没碰到右边代表 120 ps 的短竖线。每行都取自同一对触发器。</figcaption></figure>

为了分清到底是目标变了，还是别的分支需要延迟，我从同一份全局布线阶段的输入数据库重放第 46 步。原配置的 Hold 修复迭代记录与存档一致。对照组只改一个参数。

- **目标 100 ps**。这条路径保留一颗延迟单元，余量仍为 +107.869 ps。
- **目标 120 ps**。工具在 `hold15684` 前面插入 `hold19641`，修复后立即复查得到 +348.651 ps。

同一条网通往 `held` 的另一条路径，修复前已有 +386.732 ps。对照组在修复后就停了，因此不能据此推断只用一颗单元也能通过最终布线。

为什么只差 12 ps，却多出约 241 ps？库里可选的是一颗颗已经设计好的单元。插入一颗，前级负载和后级输入的变化速度也会跟着变。工具能选单元和位置，不能把总延迟正好调到所缺的皮秒数。

## 在 OpenROAD 里沿着金属线找答案

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/all.png" style="display:block"><img src="/images/repairing-timing-slack/all.png" alt="开启周围网络后的 OpenROAD 布线图，多层信号线和电源条交叠" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 7　打开周围的网络后，很难靠眼睛从一端追到另一端。</figcaption></figure>

我先在 Inspector 里核对实例名和引脚，再只保留这条路径的四段网络。看下面的图，先从左下角的绿色触发器出发。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/route.png" style="display:block"><img src="/images/repairing-timing-slack/route.png" alt="old1 先接黄色 hold19641，再到青色 hold15684，输出折回紫色逻辑门后向上进入 old2" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 8　黄色单元后插入，信号却先经过它。右下角是通往另一处逻辑的分支。</figcaption></figure>

两个延迟单元之间的 `net19640` 用了 0.96 µm 的 Metal2。第二颗的输出 `net15683` 通过过孔换层，沿 Metal3 向左走了 8.64 µm，回到带反相输入的 NOR 门 `_37114_`。门的输出 `_00859_` 再经 Metal2 向上接到 `old2.D`。

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/detail.png" style="display:block"><img src="/images/repairing-timing-slack/detail.png" alt="两颗延迟单元的 A 输入端、X 输出端及上方经过的 Metal3" width="1280" height="612" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 9　A 是输入，X 是输出。看起来横穿两个单元的长线和中间那一小段线位于不同金属层。</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal2.png" style="display:block"><img src="/images/repairing-timing-slack/metal2.png" alt="单独显示 Metal2，两个延迟单元之间只有一段很短的横线" width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 10　只开 Metal2。两颗单元之间的短横线在画面正中。</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal3.png" style="display:block"><img src="/images/repairing-timing-slack/metal3.png" alt="单独显示 Metal3，可以看到向左折返的长线和向右延伸的分支" width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 11　只开 Metal3。长横线在左端通过过孔接回逻辑门。上下两层投影重叠，只有放了过孔才导通。</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/cell-layers.png" style="display:block"><img src="/images/repairing-timing-slack/cell-layers.png" alt="从最终 GDS 单独取出的延迟单元，显示有源区、多晶硅栅、接触孔和第一层金属" width="680" height="644" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">图 12　用 KLayout 查看延迟单元内部。OpenROAD 中的放置尺寸是 4.32 × 3.78 µm。这里仅显示四个图层。</figcaption></figure>

## 用最终报告把账算完

详细布线结束后，我用提取的 SPEF 寄生参数、门级网表和时序约束重新跑了 OpenSTA。下面是[快速角 Hold 完整报告](/images/repairing-timing-slack/hold-fast.txt)里的关键数值，单位是 ns。

```text
                         Delay       Time
hold19641/X           0.229998   0.996050
hold15684/X           0.253173   1.249285
_37114_/Y             0.047081   1.296774
_56075_/D             0.000071   1.296844

data arrival time                1.296844
data required time               0.971348
hold slack                       0.325496
```

看每个单元贡献多少延迟，要读 `Delay` 列。右边的 `Time` 是一路累计到这个引脚的时间。两个延迟单元合计贡献 483.171 ps。最后用到达时间减去要求时间，得到 **+325.496 ps**。

再看代价。第二次修复前，这条路径在慢速角的 Setup 余量为 +18.402075 ns。修复后立即复查是 +17.798779 ns，损失约 603 ps。[最终慢速角 Setup 报告](/images/repairing-timing-slack/setup-slow.txt)给出 +17.796852 ns，仍然很宽裕。这条路径有条件用一部分 Setup 余量换取 Hold 余量。

整颗芯片的最差 Hold 只有 **+104.905 ps**，最差 Setup 为 **+0.963682 ns**，出现在别的路径上。120 ps 是全局布线阶段的修复目标。项目最终检查要求各角的最差余量不小于零，所以这两个结果可以同时成立。

## 下次遇到时序问题，我会怎么调

1. **先确认检查对象。** 核对时钟周期、时钟是否已传播、输入输出约束、工艺角和起终点。把数据到达时间和要求时间都记下来。只盯着一个 Slack 数字，容易漏掉时钟路径的变化。
2. **Setup 为负，先找慢在哪里。** 逻辑级数太多就考虑简化逻辑或增加流水级，新加的一拍要算进协议延迟。长线或大扇出拖慢了信号，可以试着增强驱动、复制驱动门或用缓冲器分担负载。每次都要看整条路径的延迟是否真的下降。
3. **Hold 为负，先看最短数据路径。** 确认时钟偏斜和约束合理，再考虑给短支路增加延迟。若同一驱动器还带着 Setup 很紧的接收端，先看能否在分叉后单独修。共享段上的一颗单元会影响所有下游。
4. **修改后同时复查两边。** [OpenROAD 的时序修复说明](https://openroad.readthedocs.io/en/latest/main/openroad/rsz/README.html#repair-timing)介绍了修复顺序和余量参数。先保留原始结果，每次只改一个条件。详细布线后重新提取寄生参数，再检查所有工艺角、面积和布线代价。

如果用 OpenROAD 或 OpenSTA 复核这条路径，在载入本次网表、时序库、SDC 和 SPEF 之后，可以用下面的命令。实例编号属于这次构建，换版本要从信号名重新查起。

```tcl
foreach kind {min max} {
    report_checks -from [get_pins _56079_/CLK] \
        -to [get_pins _56075_/D] -path_delay $kind \
        -format full_clock_expanded -digits 6
}
```

[下载这条路径的 36 条时序记录（CSV）](/images/repairing-timing-slack/path.csv)。其中 `38` 和 `40` 是第一次修复前后，`before`、`immediate` 是第二次修复前后，`control-after` 是 100 ps 对照组，`final` 使用最终提取值。每个阶段都包括三个工艺角的最小和最大延迟检查。

这些结果来自 [V9.2 的本地实现与复算](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/3c671b47cf485643a6b260785a54736c1c2e926e)。早期阶段使用这一版沿用的布局检查点。波形是独立模块仿真，余量是静态分析结果，回片后的实测还需要单独做。
