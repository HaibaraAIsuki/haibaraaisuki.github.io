---
title: "半导体成膜工艺的演变"
description: "栅极下的二氧化硅可以直接在硅片上长，铝线之间的二氧化硅却得换一种做法。从热氧化炉、钨塞和原子层沉积，一直讲到堆叠晶体管的背面接触和 16 nm 间距的钌互连。"
date: 2026-12-20
category: 半导体制造
tags: [CVD, ALD, CFET]
draft: false
---

成膜，就是在晶圆上做出一层厚度和成分符合要求的薄膜。有些膜可以直接利用晶圆表面的材料长出来。把原料从外面送来，让它在表面附着或反应成膜，这种做法叫薄膜沉积，也叫“沉膜”。晶圆制造的前段要用绝缘膜把栅极和沟道隔开，中段要往接触孔里填金属，把晶体管接到第一层金属线上。到了后段，每铺一层金属线，又要用绝缘膜把相邻的导线隔开。

## 01 工艺概述与工作原理

早年做硅栅晶体管，要在栅极下面长一层二氧化硅。把硅片送进 900 ℃ 以上的炉子，让硅表面氧化，就能得到这层膜。等到芯片上铺好了铝线，要在两根线之间填上二氧化硅，这个办法就用不上了。铝线经不起这样的高温，线与线之间也没有现成的硅供氧化。同样是做二氧化硅膜，得换原料，还得换设备。

### 1.1 从栅极到金属线，哪些地方需要成膜

把一颗芯片沿着厚度方向切开，顺着一根导线往下看，能看到它通过一段段竖直的金属塞，接到硅片表面晶体管的源区或漏区。沿途经过好几层布线，导线在不同高度交叉，彼此之间隔着绝缘膜。只有在需要接通的地方，才在膜上开孔，填入金属。

<figure><a href="/images/semiconductor-thin-films/cross-section.svg" style="display:block"><img src="/images/semiconductor-thin-films/cross-section.svg" width="760" height="354" alt="从第二层金属线到漏区的芯片剖面" loading="eager" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 1</strong>　沿红线从第二层金属线 M₂ 往下走，经过通孔、第一层金属线 M₁ 和钨塞 W，最后接到漏区 D。文中示意图均可点开放大，尺寸不按比例。</figcaption></figure>

沿着这条路，晶圆会一再回到成膜设备。有时要把整片表面盖住，有时只想在露出的硅上长晶体。到了图里的钨塞，工程师还得做两件看起来相反的事。先沿孔壁铺一层薄得尽量不占地方的膜，再把剩下的空间全部填实。

<div id="热氧化炉里的硅片" aria-hidden="true"></div>

### 1.2 热氧化与化学气相沉积的原料来自哪里

栅极和沟道之间的热氧化膜直接长在单晶硅上，膜很致密，和下面的硅也有稳定的界面。热氧化属于固体和气体之间的反应。氧化剂从炉外送进来，硅就取自硅片本身。氧化膜越长越厚，硅与氧化膜的交界处也随之向硅片内部移动。

如果硅片表面已经盖了别的材料，还可以从外面把硅和氧一起送进去。让含硅的气体和氧化剂在晶圆表面反应，生成的二氧化硅就能沉积在上面。这种用气态原料通过化学反应长膜的办法，叫化学气相沉积（CVD）。

<figure><a href="/images/semiconductor-thin-films/oxidation-cvd.svg" style="display:block"><img src="/images/semiconductor-thin-films/oxidation-cvd.svg" width="760" height="300" alt="热氧化消耗硅，CVD 在铝线周围沉积氧化硅" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 2</strong>　左图的红色虚线是原来的硅表面，氧化后硅与氧化膜的界面移到了虚线下方。右图中，长膜所需的硅来自硅烷。</figcaption></figure>

### 1.3 溅射、原子层沉积和电镀怎样把材料送到表面

把一块金属放到晶圆对面，用离子把金属原子打出来，让它们飞到晶圆上，这叫溅射，属于物理气相沉积（PVD）。如果让两种气态原料轮流接触表面，每一步反应到一定程度就自行停止，反复循环，就能用原子层沉积（ALD）逐次增厚。

原料也可以溶在液体里。让铜离子在通电的表面得到电子，铜就从镀液里长到了晶圆上。要是还要求新长出来的晶体沿着下面的晶格排列，这又给成膜加了一个条件，叫外延。光知道膜的化学成分，还选不出用哪台机。

## 02 工艺目的与加工对象

<div id="二怎样把晶体管接到金属线上" aria-hidden="true"></div>

### 2.1 接触孔里哪里要导电，哪里要隔离

单看一处金属接点，就能数出好几道成膜工序。除了铺导线、填金属塞、做绝缘层，孔壁上往往还要先衬一两层很薄的膜，让金属粘得牢，也防止它向周围扩散。

从晶体管的源极或漏极到第一层金属线，中间隔着一层绝缘膜。要把它们接起来，先得在绝缘膜上开一个接触孔。孔越来越窄，深度却没有跟着缩小那么多。沿用原来的铝溅射工艺，孔口已经积了不少铝，孔底还没铺好。改用气态原料，气体可以进入孔内，沿孔壁沉积一层钨，再逐渐把孔填满。这段竖着的金属柱就是钨塞（W-plug）。

接触孔的底部露着硅，侧壁露着绝缘介质。孔底既要导电，又要防止钨向硅里扩散。孔壁上的介质和钨粘得也不牢。镀钨之前先衬上钛和氮化钛（Ti/TiN），就能兼顾粘附和阻挡扩散这两项要求。

把这道工序的起点定在接触孔刚刻好的时候。孔底要接到指定的硅区，孔外原有的绝缘膜要保住。等到下一层布线进来，每只金属塞的顶面都得露出来，相邻两只塞之间却不能剩下一层把它们连通的金属。

<div id="一硅片能加热到多少度" aria-hidden="true"></div>

<div id="已经做好的部分还能受多少热" aria-hidden="true"></div>

### 2.2 已有结构还能承受多少热和应力

在硅片上注入杂质，划出晶体管的源区和漏区之后，再把它送回 900 ℃ 左右的炉子，杂质就可能向周围扩散。温度越高、停留时间越长，原先设计好的掺杂分布就越容易改变。工程师常说的“热预算”，通俗地说，就是前面做好的结构还能经受多高的温度、经受多久。

即使温度合适，一层带内应力的膜也可能让晶圆弯曲。薄膜与底层粘得不牢，到了研磨或热循环时还可能剥离。比较两种成膜条件，可以把镀膜前后的晶圆曲率、膜面的粗糙度和后续加工中出现的剥落一起记下来。

### 2.3 整片均匀性、台阶覆盖率与填孔质量

在晶圆中心和边缘量一圈，比较的是同一片上的膜厚分布。每一片都在相同位置量，再比较各片的平均值，就能看出片与片之间的差别。两项都合格，接触孔里还可能有问题。

假设平面上量到 10 nm，孔深一半处的侧壁上有 8 nm，孔底中央只有 4 nm。以平面厚度为分母，侧壁覆盖率是 80%，底部覆盖率只有 40%。衬层还要检查最薄处有没有断开。轮到填钨，问题就换成了孔里有没有空洞、研磨后孔与孔之间是否绝缘、接通后的电阻有多大。

<figure><a href="/images/semiconductor-thin-films/coverage.svg" style="display:block"><img src="/images/semiconductor-thin-films/coverage.svg" width="760" height="294" alt="晶圆取点、孔壁膜厚和填充空洞三个观察尺度" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 3</strong>　A 在同一片上取多点。B 从平面、侧壁到孔底分别量厚，数值为演算示例，单位为 nm。C 中金属表面已经合拢，下面仍有空洞。</figcaption></figure>

## 03 设备组成与系统架构

### 3.1 供气、加热与抽气如何配合

在晶圆厂里，顺着气流的方向看，大致就能看懂一台气相成膜设备的构造。原料从供气系统送来，液体和固体原料要先转成蒸气。气体进入工艺室，流过放在基座上的晶圆。加热器或射频电源给反应提供能量。剩余气体和反应副产物由真空泵或排风系统抽走，有害成分还要经过尾气处理。

先想象一只只有进气口的密闭腔室。原料一直往里送，压力就会升高。加上真空泵，压力又会跟着进气量变化。要在改变供气量时仍然稳住压力，可以在进气端用质量流量控制器（MFC）计量气体，在排气端装一只节流阀。压力计把读数送给控制器，压力偏高时开大排气通道，偏低时关小。

<figure><a href="/images/semiconductor-thin-films/reactor.svg" style="display:block"><img src="/images/semiconductor-thin-films/reactor.svg" width="760" height="376" alt="薄膜反应器的供气支路、加热基座与压力反馈回路" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 4</strong>　A、B 由各自的阀控制，惰性气体从另一支路进入。实线是气路，红色虚线是信号。控制器比较压力 P、温度 T 和各自的设定值 P₀、T₀，调节排气开度与加热功率。 <a href="https://www.asm.com/our-technology-products/ald" hreflang="en">ASM · ALD</a></figcaption></figure>

基座的温度也能这样调。可热电偶量到的是安装点的温度，压力计读到的是测量口的总压。即使这两条曲线和上一片完全重合，某种原料的分压、晶圆表面的实际温度，甚至孔底的膜厚都可能变了。

### 3.2 批量炉与单片腔室怎样分配热量

要在前段沉积致密的氮化硅膜，可以把二氯硅烷和氨气送入 700～800 ℃ 的减压 CVD（LP-CVD）炉。炉内压力降到几十帕，气体分子在两次碰撞之间能走得更远，也就更容易进入一片片晶圆之间的空隙。这种炉子也常用来沉积高温氧化硅膜。

常见的批量炉有内外两层石英管，加热器包在外管上，炉壁和晶圆一起受热，所以叫热壁炉。晶圆一片片水平放在石英舟上，片与片之间留着空隙。气体从内管底部进入，向上流过各层晶圆，越过内管顶端，再沿两管之间的夹层向下流，由真空泵抽走。

热壁炉一批能做很多片，但整根石英管升温慢，热的管壁上也会积膜。冷壁式设备主要加热托着晶圆的基座，四周的腔壁温度较低，积膜就少得多。许多冷壁机台一次只处理一片晶圆，片数多时，做完一批就比较费时。受基座耐热能力等条件限制，一些冷壁减压设备在 500 ℃ 以下工作，常用来沉积金属。

### 3.3 射频电源、靶材与冷却背板各管什么

打开一些等离子体成膜设备的外壳，会发现里面的供气、抽气和射频系统跟刻蚀机很像。两者在接线上有个值得留意的地方。射频偏压加在哪一侧，会影响离子轰击哪个表面。利用这一点，同一台设备甚至可以一边往两根导线之间填绝缘材料，一边把缝口多长出来的部分刻掉。

在一台直流磁控溅射机里，金属靶接负电位。低压氩气放电，正氩离子被加速拉向靶面，撞出金属原子。要清理晶圆表面，则可以把偏压加在晶圆一侧。这就是后面清理接触孔时要用的逆溅射。

靶材焊在通冷却水的铜背板上，背后的磁铁把电子约束在靶面附近，维持较高的等离子体密度。用过一段时间的靶材上，常能看见一圈凹槽。那里受到的离子轰击最强，金属消耗得最快。有的靶材在制造时就把这一圈做厚些，整块靶能多用一段时间。

如果溅射的是钛靶，还可以往氩气里加氮气，或再加少量氧气。钛和这些气体反应，可以形成氮化钛（TiN）或氮氧化钛（TiON）。控制膜的成分和晶界结构，有助于阻碍金属沿晶界扩散。这种做法叫反应性溅射。

### 3.4 真空传送与脉冲阀怎样隔开不该相遇的物质

一边是大气，一边是真空，中间加一道有两扇门的装载锁。外门关好，抽到允许的压力，才打开内门，让机械手来取片。这样，晶圆每进出一次，工艺室都能保住自己的真空环境。

时分式 ALD 要把两种原料在时间上隔开。快阀决定每次送气的起止，短管路和较小的死体积让上一次的原料容易被吹走。如果阀门关了，支管里却还有气体慢慢跑出来，下一种原料就可能提前跟它相遇。

## 04 第一性原理

### 4.1 吸附、扩散和成核怎样连成一层膜

一个原子撞到表面，可能弹走，也可能被吸附。留下来的原子受热后有机会跳到旁边的位置，或脱附回到气相。几个原子碰到一起，形成能稳定存在的晶核，后来的原子再落到这些小岛上。岛长大，彼此相接，最先连通的那条路已经能导电，旁边却可能还有大片裸露的基底。

<figure><a href="/images/semiconductor-thin-films/islands.svg" style="display:block"><img src="/images/semiconductor-thin-films/islands.svg" width="760" height="253" alt="金属岛从孤立到电学贯通再到连续覆盖的俯视图" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 5</strong>　俯看一层以岛状方式生长的金属。B 中左右电极已经导通，灰色基底仍有裸露。到 C，金属才把底面盖住。 <a href="https://www.mdpi.com/2079-4991/10/11/2225" hreflang="en">Colin et al. · Nanomaterials</a></figcaption></figure>

如果金属只覆盖了一半面积，覆盖处平均厚 2 nm，按体积除以总面积折算，等效厚度就是 1 nm。同样的读数，也可能来自处处都厚 1 nm 的连续膜。要拿它做扩散阻挡层，一处针孔就值得追查。

### 4.2 输运和表面反应，哪一步限制生长速度

以平坦晶圆上的热 CVD 为例。假定只有一种原料限制生长，表面按一级反应消耗它，边界层里没有气相反应。稳态下，到达表面的净通量恰好等于表面消耗的通量。把两项写在一起，就能消掉难以直接测量的表面浓度。

$$
J=h_g(C_g-C_s)=k_s C_s
$$

$$
J=\frac{h_g k_s}{h_g+k_s}\,C_g
$$

$C_g$ 和 $C_s$ 分别是主气流和表面附近的原料浓度（mol/m³），$h_g$ 是传质系数，$k_s$ 是表面反应速率常数，两者的单位都是 m/s。算出的 $J$ 是单位时间内每平方米消耗的原料物质的量（mol·m⁻²·s⁻¹）。要换成膜厚增长速度，还要知道反应配比和膜的密度。

当 $k_s$ 远小于 $h_g$，表面来不及反应，升温加快反应往往很有效。反过来，当 $k_s$ 远大于 $h_g$，表面等着原料送来，继续加热收效就小了。这时值得检查气流和浓度。这个[简化模型](https://cns1.rc.fas.harvard.edu/facilities/docs/Chemical%20Vapor%20Deposition%20by%20LX.pdf#page=5)适合比较两种极限，遇到深孔或表面会饱和的 ALD，还得考虑孔内输运和剩余反应位点。

### 4.3 平均自由程和孔口怎样筛选入射方向

同一种稀薄气体，用硬球近似，平均自由程 $\lambda$ 与绝对温度成正比，与压力成反比。温度不变，压力减半，平均自由程就加倍。溅射粒子少碰撞几次，容易保留原来的方向。可方向对不对，还要看孔口。

从直壁圆孔的底部中心向上看。孔深 $H$，直径 $W$，能直望孔外的半角为 $\arctan(W/2H)$。深宽比达到 10∶1，偏离竖直方向约 2.9° 就碰到孔壁了。这个角度只管直线飞行的粒子。气体分子和孔壁碰撞后还有可能再出发，能走多深又取决于每次碰壁时有多大概率被消耗。

<div id="原子层沉积怎样控制膜厚" aria-hidden="true"></div>

### 4.4 表面自限制怎样把 ALD 循环数换成膜厚

普通的热 CVD 可以让两种原料同时进入反应室。典型的 ALD 则把两种原料分开送，中间还要把反应室吹扫干净。以原料 A 和 B 为例，一轮沉积要分四步走。

1. 通入 A。A 分子和晶圆表面能与它反应的位置结合。这些位置都被占满后，继续通 A，表面也很难再多吸附一层。
2. 通入惰性气体，把腔内剩余的 A 和反应副产物带走。
3. 通入 B。B 和留在表面的物质反应，生成所需的薄膜，同时为下一轮反应留下新的表面。
4. 再用惰性气体吹扫，带走多余的 B 和副产物，随后开始下一轮。

第一步里，原料还在送，表面反应却会自己停下来。这就是“自限制”。等两次表面反应都充分进行，每轮长出的厚度就比较稳定。测出每轮大约长多少，再决定做多少轮，就能把膜厚控制到原子尺度。这里容易误会的是，反应达到饱和，并不保证每轮都恰好铺满一整层原子。

<figure><a href="/images/semiconductor-thin-films/ald-cycle.svg" style="display:block"><img src="/images/semiconductor-thin-films/ald-cycle.svg" width="760" height="352" alt="一个 ALD 循环中的两次供料和两次吹扫" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 6</strong>　按编号依次读图。金色表示 A 占据的反应位点，蓝色表示 B 反应后的表面。这里用氩气吹扫。圆点表示位点，不代表每轮长出完整的一层原子。 <a href="/images/semiconductor-thin-films/source-p20.png" hreflang="zh">查看原图</a></figcaption></figure>

以[三甲基铝和水制备氧化铝](https://web.mit.edu/scholvin/www/mq753/Documents/SOP.ALD-EML.pdf#page=6)为例。三甲基铝和表面羟基反应，放出甲烷，表面留下带甲基的铝物种。吹扫后引入水，水和表面甲基反应，又放出甲烷，表面重新出现羟基。吹扫带走的是多余的气体和副产物，已经化学吸附的那部分得留下。

在稳定生长区间，厚度增量约等于循环数乘以每周期生长量（GPC）。举个算例，每周期长 0.1 nm，要加厚 5 nm 就做 50 轮。每轮若用 2 秒，光是反应和吹扫就要 100 秒。换了底层材料，最初几轮可能还在成核，直接套用这个乘法会算错。

## 05 完整工艺流程

<div id="镀钨前晶圆要经过哪几个腔室" aria-hidden="true"></div>

### 5.1 钨塞进片、孔底清理与衬层沉积

跟着一片刚刻好接触孔、去掉光刻胶并清洗过的晶圆走。先核对孔径、孔深和孔底是否刻通。假如孔底还压着一层刻蚀残留物，后面即便填满了钨，电流也过不去。

在一种传统钨塞工艺里，孔底清理和 Ti、TiN 两道衬层沉积都用溅射设备，填钨又要换到 CVD 腔。为了保住刚清理好的表面，可以把这些腔室接在同一个真空传送平台上，组成集群设备（Cluster Tool）。

晶圆先进入溅射刻蚀腔。射频电源接在晶圆一侧，离子轰击孔底，去掉硅扩散区表面自然生成的氧化膜，降低接触电阻。这一步叫逆溅射。接下来，晶圆依次进入两个溅射腔，先镀 Ti，再镀 TiN，最后送入 W-CVD 腔沉积钨。整个转移过程都在真空中完成，刚刚清理过的表面就不会在两道工序之间又暴露在空气里。

<figure><a href="/images/semiconductor-thin-films/handoff.svg" style="display:block"><img src="/images/semiconductor-thin-films/handoff.svg" width="760" height="385" alt="装载锁和四个工艺腔经真空传送腔连接，出片后另做 CMP" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 7</strong>　沿数字顺序走。晶圆经装载锁进出，机械手在中央真空腔内逐次取送。Ar⁺ 清理、Ti、TiN、W 分腔进行。右侧 CMP 是出片后的另一台设备。</figcaption></figure>

<div id="钨塞中间的那条接缝" aria-hidden="true"></div>

### 5.2 钨成核、填孔与沉积终点

在一种传统的冷壁单片 CVD 工艺中，先用硅烷还原六氟化钨（WF₆），在衬层上长出薄薄的钨成核层，再用氢气还原 WF₆，把钨加厚。孔口、孔壁、孔底和孔外的平面都在长。

镀钨时，原料气体有时会绕过晶圆边缘，跑到背面去。钨长在这里，附着不牢，脱落的颗粒会影响良率，还可能跟着载具带到别的机台。为此，设备在晶圆边缘压上一圈金属环，同时从背面的缝隙向外吹惰性气体，拦住绕过来的原料。

假设这台机按时间结束沉积。先在同样图形的试片上分几档时间停机，切开最难填的孔，看哪一档能填好，还能在表面留出足够的研磨余量。量产时按验证过的时间关断原料，吹扫、抽走余气，等压力和温度满足传送条件，再经装载锁出片。定时器到了，只能说明这段程序走完了。

### 5.3 研磨、截面检查与电性验证

化学机械平坦化（CMP）把化学反应和机械研磨结合起来。先去掉孔外多余的钨，再清掉平面上的 Ti/TiN，露出绝缘介质。清洗、干燥后，检查平面上有没有残留金属、塞顶有没有凹得太深。沿孔中心切开，两侧钨膜相遇的地方常有一条细细的接缝。要把它和内部确实缺了一块金属的空洞分开看。

<figure><a href="/images/semiconductor-thin-films/tungsten-plug.svg" style="display:block"><img src="/images/semiconductor-thin-films/tungsten-plug.svg" width="760" height="296" alt="整面沉积钨和研磨后留在接触孔内的钨塞" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 8</strong>　蓝色是 Ti/TiN 衬层，红线是钨从孔壁和孔底长出后相遇的接缝。研磨去掉了表面的钨，接缝仍留在孔里。 <a href="/images/semiconductor-thin-films/source-p10.png" hreflang="zh">查看原图</a></figcaption></figure>

平面上适合用光学模型描述的薄膜，可以用[椭偏量测](https://nano.nau.edu/knowledge-base/techniques/spectroscopic-ellipsometry/)从反射光偏振态的变化拟合厚度。埋在不透明钨层里的空洞，这样看不到。做工艺验证或失效分析时，可以在样片上用聚焦离子束切开指定位置，再用扫描电镜看孔底、侧壁和接缝。[钨塞截面与研磨示例](https://web.stanford.edu/class/ee311/NOTES/Deposition_Planarization.pdf#page=26)

经表面检查合格的晶圆可以交给第一层布线。等测试结构的连线也做好，再把许多接触串成一条[接触链](https://fabweb.ece.illinois.edu/lab/devices/contacts.aspx)量电阻。链路开路或阻值异常偏高，说明要往回查。总电阻还包括连接段，光凭这一个数很难指认某只塞里有空洞。用四端开尔文结构复测单个接触，再对照截面，才能逐步缩小范围。

<div id="铜线为什么要先挖槽再填金属" aria-hidden="true"></div>

### 5.4 铜互连的双大马士革与电化学沉积

铝布线的做法是先铺一整层铝，用光刻胶把要保留的线条盖住，再把周围的铝刻掉。导线越细，电阻越大，信号在互连线上花的时间也越长。改用导电性更好的铜，可以降低电阻，却碰到了一个加工上的问题。铜很难像铝那样用干法刻蚀出细线。

于是，刻蚀这道工序往前挪了。先在绝缘膜里刻出导线的沟槽和连接上下层的通孔，铺好阻挡层，再溅射几十纳米厚的铜晶种层。薄薄的一层铜把待镀的表面连通，接上电源，就可以用含硫酸铜和添加剂的镀液把铜镀厚。电解电镀的速度比化学镀快，适合把沟槽和通孔填满。

在喷流式电镀机里，晶圆充当阴极，待镀面朝下，扣在杯口缓慢转动。网状阳极在杯底，镀液从下往上冲向晶圆。电流、镀液浓度和温度都会影响铜长得多快。速率稳定下来以后，便可以靠电镀时间控制厚度。

<figure><a href="/images/semiconductor-thin-films/ec-cell.svg" style="display:block"><img src="/images/semiconductor-thin-films/ec-cell.svg" width="760" height="392" alt="倒置晶圆电镀槽的阴极、铜阳极、供电与镀液流向" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 9</strong>　这是一种可溶铜阳极的配置。蓝线经边缘触点接到铜晶种层，红线接阳极。蓝箭头表示镀液流动，棕箭头表示向镀面输送的铜离子。图中略去隔膜和外部循环系统。 <a href="https://classone.com/wp-content/uploads/PAN100-ECD-Fundamentals-11.20.pdf#page=2" hreflang="en">ClassOne · Fig. 2</a></figcaption></figure>

在阴极上，反应可以写成 Cu²⁺ + 2e⁻ → Cu。镀液把铜离子送来，电源经边缘触点和晶种层送来电子。要是孔壁某一段晶种层断开了，下面一块铜又没有别的导电通路，镀液即使流得到那里，也很难从这块孤立的铜上继续电镀。

晶圆进机台时是干的，出机台交给下一道工序时也得是干的。为了做到“干进干出”，电镀槽旁还要配清洗和干燥室。用过的镀液另行收集，可以经过蒸馏回收等处理，余下的废水再送往厂内的废水处理设施。

最后再用 CMP 研磨。磨到绝缘膜露出来时，留在沟槽里的是横向的导线，留在通孔里的是竖直的铜塞。两者一次填铜成形，这就是双大马士革工艺。

<figure><a href="/images/semiconductor-thin-films/dual-damascene.svg" style="display:block"><img src="/images/semiconductor-thin-films/dual-damascene.svg" width="760" height="285" alt="双大马士革工艺的开槽、填铜和研磨" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 10</strong>　先在介质里刻出沟槽和通孔，再铺阻挡层、铜晶种层并电镀填满。沿虚线磨去多余的铜，横向导线和竖直铜塞就连在了一起。</figcaption></figure>

## 06 技术发展与历史演进

### 6.1 从卧式炉到立式炉，晶圆尺寸怎样改变设备

在早期的[湿法热氧化](https://www.utep.edu/engineering/nanomil/processes/oxidation_basics.html)中，可以用氢氧燃烧产生水蒸气。蒸气穿过已经长好的氧化膜，到达硅界面继续反应。总反应为 Si + 2H₂O → SiO₂ + 2H₂。随着晶圆直径增大，反应式没变，先得改的却是装片方式。

常规热氧化在常压下就能进行，省去了抽真空的设备。要长很厚的氧化膜，有时也用高压炉。一次装炉，通常能把 50 到 100 片晶圆排在同一个石英舟里。

早年的晶圆小，操作员从卧式炉的一端把石英舟送进去。到了 200 mm 晶圆逐渐普及的时候，水平放置的炉管连同装卸机构要占去很长一段地面，自动装卸也不方便。立式炉把炉管竖起来，石英舟从底部自动升降。地面省下来了，炉顶却得留出足够的空间。有些晶圆厂在定无尘室的层高时，先得看看立式炉有多高。

<div id="在铝线上沉积绝缘膜" aria-hidden="true"></div>

### 6.2 铝布线后的低温沉积与等离子体增强

在一些传统工艺中，550～800 ℃ 的温度范围适合用减压 CVD 沉积较致密的氧化硅膜，常用的原料有二氯硅烷（SiH₂Cl₂）和一氧化二氮（N₂O）。等铝布线做好，后续沉积温度往往要压到 450 ℃ 以下。这时可以用硅烷（SiH₄）和氧气（O₂），在常压下沉积低温氧化硅膜。

铝线做好后，芯片表面还要覆盖一层氮化硅钝化膜，保护下面的器件和布线。前面讲的氮化硅工艺要加热到 700～800 ℃，铝布线承受不了。把常压热 CVD 的温度降到 400 ℃ 左右，单靠加热，又很难让硅烷和氨气充分反应，得到符合钝化要求的含氢氮化硅膜。

20 世纪 80 年代，尽管人们担心等离子体会损伤器件，等离子体增强化学气相沉积（PE-CVD）还是逐渐用在了这道工序上。典型设备用频率为 13.56 MHz 的射频电源产生等离子体。电子从电场获得能量，撞上硅烷和氨气分子，使它们分解成容易反应的活性基团。这样，晶圆本身就不必加热到那么高的温度。

常见的平行板电容耦合设备，上面是带有许多小孔的供气喷头，下面是托住晶圆的基座。早期一种阳极耦合接法以喷头为阴极、基座为阳极。这类设备后来也用于沉积低介电常数（low-k）介质膜。

这些温度只对应上面几种材料和反应。对一片还没有铺金属的晶圆，能一次处理许多片的热壁炉仍有吸引力。对已经铺好铝线的晶圆，等离子体省下的热预算，可能得用额外的损伤检查来换。

### 6.3 金属布线从蒸发、溅射到整面填钨

钨有六氟化钨这样的气态原料可用。许多金属却很难找到合适的前驱体，也就是既方便送进反应室，又能在允许的温度下分解或反应、留下所需金属的原料。过去做金属布线，常用物理气相沉积（PVD），其中最常见的办法是溅射。

在 3 英寸、4 英寸晶圆的年代，热蒸发和电子束蒸镀都用过。热蒸发处理高熔点金属比较困难。蒸发源又近似一个点，晶圆直径越大，中心和边缘接收到的金属量越难保持一致。大尺寸晶圆的多层金属布线后来多用单片式溅射设备，几个溅射腔可以共用一套传送系统。

20 世纪 80 年代中期，晶体管越做越小，多晶硅栅的电阻逐渐成了问题。早期金属 CVD 的一个用途，就是在多晶硅上再沉积一层钨硅化物（WSi₂），做成电阻较低的双层栅。钨的另一个用途，切开芯片就能看到。

20 世纪 90 年代，人们尝试过选择性沉积，只让钨长在接触孔里。这样，孔填满了，晶圆表面也还是干净的。困难在于，量产时很难让每一片晶圆都保持这样的选择性。

后来广泛采用的整面沉积（Blanket W）把难题留给了下一道工序。允许钨长到孔外，再靠 W-CMP 把多余的部分磨掉。这样就不必在填满每只孔的同时，还要求周围的整片介质始终不长钨。代价是多沉积一层要磨掉的金属，还要控制研磨留下的凹陷。

<div id="像涂光刻胶一样涂绝缘膜" aria-hidden="true"></div>

### 6.4 旋涂与扫描涂布怎样取舍

除了电镀，晶圆厂还有一种常见的液相成膜办法。把绝缘材料溶在有机溶剂里，就能像涂光刻胶一样涂到晶圆上。先用真空吸盘吸住晶圆，往中央滴上涂布液，再让晶圆高速旋转。液体向外铺开，留下薄薄一层。随后加热到 300～400 ℃，赶走溶剂，让膜固化。这就是旋涂电介质（SOD）工艺，可以用来做氧化硅膜，也可以做 low-k 和超低介电常数（ULK）薄膜。

旋涂设备结构简单、成本较低。能用哪些材料，要看能否配成合适的涂布液。有些旋涂膜的稳定性也比不上热氧化膜或热 CVD 膜。

旋涂时，大部分液体最后都甩出了晶圆。偏偏到了晶圆边缘那圈略显粗糙的斜面上，又容易积下一圈液体，有些还会绕到背面。因此，旋涂机上常能看到两组冲洗喷嘴，一组对着边缘，另一组对着背面。

涂布液价格高，甩出去的那部分就很可惜。扫描涂布设备改用多个喷嘴从晶圆上方扫过，走到哪里，涂到哪里，省下了不少用液量。原来借晶圆高速旋转顺带完成的边缘和背面冲洗，在这类设备上却得另想办法。

<div id="三栅极下的薄膜和沟道里的应力" aria-hidden="true"></div>

<div id="栅极绝缘膜为什么又要做厚一点" aria-hidden="true"></div>

### 6.5 栅介质从二氧化硅到高介电常数薄膜

前面提到，早期晶体管的栅极和沟道之间，隔着一层二氧化硅。栅极隔着这层膜控制沟道里的电荷。晶体管缩小，栅极也跟着缩短。为了让栅极仍能有效地控制沟道，二氧化硅膜越做越薄。薄到一定程度，电子可以借助量子隧穿穿过这层绝缘膜，栅极漏电就大了。

把栅极和沟道看作电容器的两块极板，就容易理解选材料时的考虑。极板面积一定，绝缘膜越薄，电容越大。还有一个办法也能增大电容，就是换用介电常数更高的材料。

二氧化硅（SiO₂）的相对介电常数 k 约为 4。换成 k 大于 10 的高介电常数材料（high-k），在电容相同的条件下，膜就可以做厚一些，电子也就没那么容易穿过去了。

不过，许多 high-k 材料和单晶硅直接接触，界面没有 SiO₂ 和硅的界面稳定。实际制作时，常在硅表面保留一层很薄的 SiO₂，在上面再长 high-k 膜。HfSiO(N)/SiO₂ 和 HfAlO(N)/SiO₂ 都是这样的叠层。

整个栅极介质层只有几纳米厚，还要分成不同材料的几层。控制其中一层的厚度，差一点就可能影响器件性能。20 世纪 70 年代已经出现的原子层沉积（ALD），在这样的场合很有用。

每长一点膜就得送两次原料、吹扫两次，做厚膜相当费时。用 ALD 做 high-k 栅介质这类很薄、对厚度要求又很严的膜，就比较合算。为了让一台设备在同样时间里多做几片晶圆，有的半批量机台一次能装 6 片直径 300 mm 的晶圆。对于磁阻式随机存储器（MRAM）里的铁磁层、铁电随机存储器（FeRAM）里的铁电层，研究人员也在尝试用 ALD 来制备。

<div id="在源极和漏极里长出硅锗" aria-hidden="true"></div>

### 6.6 硅锗外延与沟道应力工程

要让载流子更快地通过沟道，除了缩短沟道，还可以让它们在同样的电场下移动得快一些。改变硅晶格的间距，就能影响载流子的迁移率。制作应变硅晶体管时，常用到一种很早就有的设备，叫外延炉（Epi）。

在单晶硅上继续长一层硅，新长出来的原子沿着下面已有的晶格排列，接着长成单晶，这叫同质外延。早年做双极晶体管，用硅外延层来降低集电极电阻。早期 CMOS 工艺也用它来抑制闩锁效应，减少器件内部出现意外导通通路的风险。

有些硅外延工艺的温度超过 1,000 ℃。小尺寸晶圆时代，批量外延炉有带转盘的钟罩式，也有圆筒式，常靠感应线圈加热。到了 200 mm 和 300 mm 晶圆普及以后，常见设备改为一次处理一片晶圆，用大功率灯透过石英腔壁加热。

做应变硅时，外延层可以换成晶格间距比硅大的硅锗（SiGe）。在一种晶体上沿着它的晶格生长另一种材料，叫异质外延。

以 pMOS 晶体管为例，在沟道两侧的源区和漏区各挖一个凹槽，再在槽里外延生长 SiGe。硅锗按它自身的晶格间距排列，本来要占更宽的位置。现在两侧都受周围硅晶体的约束，夹在中间的硅沟道就受到挤压。这种压应力改变了沟道的晶格间距，有利于提高空穴迁移率。对于 nMOS 晶体管，常用的办法则是施加张应力，提高电子迁移率。

<figure><a href="/images/semiconductor-thin-films/sige-channel.svg" style="display:block"><img src="/images/semiconductor-thin-films/sige-channel.svg" width="760" height="304" alt="pMOS 源区和漏区内的硅锗使沟道受到压应力" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 11</strong>　源区 S 和漏区 D 内的 SiGe 从两侧挤压栅极 G 下方的硅沟道。红箭头表示受力方向。</figcaption></figure>

应力也可以从上方传进来。在沟道上方沉积一层带有内应力的氮化硅（Si₃N₄）膜，下面的硅也会受力。前面拿来保护铝布线的氮化硅，到了这里，用上的是它的力学性质。

## 07 工程问题与解决方案

<div id="减压炉里为什么上面的温度要高一些" aria-hidden="true"></div>

### 7.1 同一炉里上薄下厚，先查供气还是温度

再看前面的立式减压炉。把同一炉里每片的平均厚度按舟位排出来，如果从下到上越来越薄，可以沿气流方向想一遍。

按这个走向，最下面的晶圆先接触新鲜原料。气体一路向上，原料不断被消耗，到了最上面，浓度已经低了。要是整根炉管温度一样，同一炉里，上面几片的膜就容易比下面的薄。

可上区实际温度偏低，也能画出同样一条曲线。先核查装片后的温度分布。再固定温度和压力，用相同装片方式改变进料量，比较上、下片的厚度比。上端随供料增加而明显追上来，原料耗尽的解释就多了一条证据。

只有局部生长速率还对温度敏感时，分区加热才有足够的调节余量。

实际调炉时，可以把上部加热区的温度调高一些。上面的原料虽然少了，反应却快了些。把各区的温度调合适，同一炉晶圆的膜厚反而更接近。

<figure><a href="/images/semiconductor-thin-films/lp-cvd.svg" style="display:block"><img src="/images/semiconductor-thin-films/lp-cvd.svg" width="760" height="380" alt="立式双管减压炉内的气流、温度和反应物浓度" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 12</strong>　气体沿内管上升，越过管口后沿夹层返回。上部的原料浓度 C₂ 低于下部的 C₁，提高上部温度 T₂ 可以补偿反应速率的下降。 <a href="/images/semiconductor-thin-films/source-p9.png" hreflang="zh">查看原图</a></figcaption></figure>

如果加热之后膜厚几乎不动，就回到传质这一端，试着改变进气分布或减少每炉装片数。少装片会损失产能，升温会占用热预算。复测时除了片间差异，还得看每一片从中心到边缘有没有变差。

<div id="溅射出来的金属能落到孔底吗" aria-hidden="true"></div>

### 7.2 孔底偏薄，怎样区分几何遮蔽和供料不足

从靶面飞出的金属原子方向各异。孔又窄又深，斜着飞来的原子大多落在孔口和侧壁，能抵达孔底的很少。早期有人在靶材和晶圆之间装一块蜂窝状的准直器，只让接近垂直入射的粒子通过。用久了，挡下来的金属把准直器的小孔也越镀越窄，得经常拆洗或更换。

长抛溅射（Long Throw）把靶材和晶圆之间的距离拉大。想象一下，从靶面同一个位置飞出两个原子，方向只差一点，飞得越远，落点就离得越开。斜着飞的粒子更容易落到腔壁上，到达晶圆的粒子中，接近垂直入射的比例就高了。

<figure><a href="/images/semiconductor-thin-films/sputtering.svg" style="display:block"><img src="/images/semiconductor-thin-films/sputtering.svg" width="760" height="348" alt="准直器和长抛溅射对入射角的筛选" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 13</strong>　左边用准直器挡住斜飞的粒子，右边拉开靶材与晶圆的距离。红线标出抵达晶圆的路径，虚线标出被挡下或落到腔壁上的路径。</figcaption></figure>

拿一组深度相同、开口不同的孔做对照，在平面膜厚相同时量底部和侧壁。若入射方向收窄后底部变厚，侧壁却更薄，说明方向改善了孔底可见性，也牺牲了侧壁覆盖。还得记下达到同一平面厚度花了多久。

换成 ALD，先固定循环数和温度，保证两次吹扫充分，分别延长 A 或 B 的暴露时间。平面厚度不变，孔底却随某一步加长而增厚，说明平面已经饱和，孔底在这一步接触到的原料还不够。若两步加长都没用，再用同样底材的平面试片查最初几轮是否成核困难。

这也解释了为什么 ALD 设备要花不少工夫设计供气喷嘴。靠近进气口的地方已经反应完了，离得远的地方、深孔的底部，可能还没接触到足够的原料。如果这时就切换到吹扫，长出来的膜就会有厚有薄。设备厂商会用热流体仿真比较不同喷嘴结构下的气流分布，尽量让同一批晶圆都能在规定的供气时间内完成反应。

### 7.3 孔口已经合拢，里面为什么还有空洞

两根导线靠得很近时，填满线间的窄缝还有个麻烦。膜沿着缝的两侧生长，入口处的膜如果长得太快，两边就会先在上面碰头。此时从表面看，缝已经填平了，切开一看，里面却留着空洞。

算一条宽 20 nm 的直槽。两壁各长厚 $t$，剩下的宽度就是 $20\,\mathrm{nm}-2t$。槽口每边长到 10 nm 时，若深处每边只长了 5 nm，里面还剩 10 nm 宽的空隙。这时再延长沉积时间，只会把外面的膜加厚。即使两壁从上到下等厚，对向生长也会留下一道会合面。

有一种电感耦合等离子体 CVD（ICP-CVD）设备，一边沉积，一边修整缝口。绕在腔体外面的射频线圈产生高密度等离子体，让介质较快地沉积下来。晶圆基座上另加射频偏压，引导离子轰击晶圆，把缝口两边凸出的部分削掉一些。入口能多敞开一会儿，下面就有时间填实。

修得太狠又会把已经长好的膜打掉。比较几组偏压时，除了看封口位置，还要看净沉积速率和下层损伤。铜电镀可以从另一个方向想。能不能先让底部长起来，等它快追到槽口时再把口封住？

### 7.4 电镀铜怎样从槽底向上填充

镀液里的抑制剂和加速剂会改变铜在各处析出的速度。目标是让槽口和侧壁的生长慢下来，槽底相对长得更快。检验这个想法，可以用相同图形的样片在几个不同的电镀时间点停下来，比较填充前沿的位置。

<figure><a href="/images/semiconductor-thin-films/ec-fill.svg" style="display:block"><img src="/images/semiconductor-thin-films/ec-fill.svg" width="760" height="488" alt="铜在槽口提前闭合与从槽底向上填充的分时截面对比" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 14</strong>　每行从左往右读。A 槽口先封住，红边圈出空洞。B 槽底先升高，最后才在表面留下待磨去的铜。棕色是晶种层，金色是电镀铜，红箭头表示生长方向。 <a href="https://classone.com/wp-content/uploads/Technical-Sheet-Copper-Damascene.pdf#page=1" hreflang="en">ClassOne · SEM</a> · <a href="https://www.nist.gov/publications/curvature-enhanced-adsorbate-coverage-mechanism-bottom-superfilling-and-bump-control" hreflang="en">NIST · Cu</a></figcaption></figure>

若同一位置在第一张截面上就没长铜，先查晶种层是否连续、镀液有没有润湿到那里。若起初处处有铜，后来才封口，才更值得查添加剂作用和电流分布。最后还得比较最窄和最宽的槽、表面多镀的铜层厚度，以及研磨、布线后的[通孔链电阻](https://www.mdpi.com/2072-666X/11/1/32)。

<div id="常压-cvd-的清洗问题" aria-hidden="true"></div>

### 7.5 常压 CVD 的腔壁积膜与清洗周期

常压 CVD（AP-CVD）靠加热使原料反应，既省掉了真空泵，也用不着射频电源，排气可以接入厂房的排风系统。早年加工 125 mm（5 英寸）晶圆时，有一种批量式设备把气体竖直吹向晶圆。后来晶圆越做越大，常见的水平单片式设备让晶圆平放在传送带的托盘上，一片接一片，匀速从供气头下面经过。

晶圆出了反应区，膜厚就不再增加。腔壁、载具和排气口却一直留在原地，每过一片晶圆，上面也可能多积一点氧化物。设备用久了，这些地方都得清洗。

这类常压设备没有抽真空和产生等离子体的装置，很难直接在腔内用等离子体刻蚀掉积膜。过去常要停机，把零件拆下来清洗。专门用氟化氢（HF）蒸气清除氧化物的设备，也用在了这道维护工序上。

如果颗粒数随清洗后的累计片数上升，清洗后又回落，可以把下一次清洗提前，看趋势能否重复。若只在某个载具经过时突然升高，还得查载具本身。清洗过勤会吃掉机时，间隔过长又可能把脱落的颗粒送回晶圆。

<div id="四晶体管上下堆叠金属线越排越密" aria-hidden="true"></div>

## 08 技术前沿与未来方向

### 8.1 从鳍片到环绕栅，薄膜要包住哪些新表面

在鳍式场效应晶体管（FinFET）里，硅沟道像一道竖起的窄鳍，栅极包住它的顶部和两侧。到了全环绕栅极（GAA）纳米片晶体管，沟道变成几片上下排列的薄片。栅极还要伸进片与片之间，把每片沟道的四周都包起来。以前在硅片表面做的栅介质和金属栅，现在连悬空薄片的底面也得覆盖。

<figure><a href="/images/semiconductor-thin-films/gaa-wrap.svg" style="display:block"><img src="/images/semiconductor-thin-films/gaa-wrap.svg" width="760" height="330" alt="栅极覆盖鳍片三面和包围多层纳米片的截面对比" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 15</strong>　沿沟道方向看，金色为金属栅 G，深蓝色为栅介质，斜纹为硅。右图中每片硅的下表面也要先铺介质，再包上金属。 <a href="https://www.imec-int.com/en/imec-magazine/imec-magazine-december-2019/scaling-cmos-beyond-finfets-from-nanosheets-and-forksheets-to-cfets" hreflang="en">imec · FinFET / GAA</a></figcaption></figure>

在 2 nm 和 Intel 18A 这一代工艺中，GAA 纳米片开始用于量产。Intel 18A 还采用了名为 PowerVia 的背面供电技术，把一部分供电线路移到晶圆背面，给正面的信号线腾出空间。

如果把 nMOS 和 pMOS 也叠起来，底下那只晶体管的电极从哪里接出来？两只晶体管的栅极又该怎样分别调节？比利时微电子研究中心（imec）在 2025 至 2026 年公布的研究里，有几项实验正好能说明这些问题。

<div id="从纳米片到上下堆叠的晶体管" aria-hidden="true"></div>

### 8.2 外壁叉片与互补场效应晶体管的布局

从上面看一对组成 CMOS 电路的晶体管。nMOS 和 pMOS 并排放，标准单元的高度里就得给两者之间的空隙留出位置。想在同样的面积里多排下几个标准单元，可以缩小这段间距，也可以把其中一只晶体管挪到另一只上方。

在 imec 的 [2026 年逻辑工艺路线图](https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell)上，A14 对应 2028 年，沿用 GAA 纳米片。图中栅极间距（CPP）是 45 nm，标准单元高度约 115 nm，合 5.5 个布线轨道。A14、A10 这些是节点代号。要知道一只器件究竟哪里缩小了，还得回到版图上量。

imec 在 2025 年 VLSI 研讨会上介绍的[外壁叉片方案](https://www.imec-int.com/en/articles/outer-wall-forksheet-bridge-nanosheet-and-cfet-device-architectures-logic-technology)把介质墙放在相邻标准单元的边界。这样缩小的是相邻 p 型器件之间、相邻 n 型器件之间的距离。源漏外延时，这堵墙还没做，预留位置下方有一道连续的硅脊。硅锗可以从这里起晶，长出的源漏区仍能向沟道施加应力。

另一种排法叫互补场效应晶体管（CFET）。nMOS 和 pMOS 上下堆叠，俯视时，两只晶体管有很大一部分重合。原来横在两者之间的那段距离，也就不再占用标准单元的高度。

沿着[图中的 CFET 路线](https://drupal.imec-int.com/sites/default/files/2026-08/Figure%201%20-%20imec%20roadmap.jpg)，A7 对应 2033 年前后，标准单元的目标高度约 80 nm，合 4.5 个布线轨道。到 2038 年前后的 A3，设想中的高度降到 50 nm 左右，约 3 个轨道。这些是研发目标。下面的电流和电阻来自试验器件。

<div id="底层晶体管的背面接触" aria-hidden="true"></div>

### 8.3 CFET 底层源漏外延与背面接触

把一上一下两只晶体管接出来，最直接的办法是从正面打孔。要接到底层，孔就得从上层器件旁边一直打下去。孔越深，金属接触的电阻越难控制，还得在上层源漏区和正面布线之间给它留出位置。对 CFET 来说，背面供电网络（BSPDN）的一项便利就在这里。晶圆翻面以后，可以从背面就近接到底层的源极或漏极。

不过，背面接触能做多大，和晶圆翻面之前的一道外延工序有关。

以底层是 pMOS 的单片集成 CFET 为例，制作源漏时，要外延生长掺硼硅锗（SiGe:B）。如果打算等晶圆翻面后再做背面介质隔离层（BDI），长硅锗时，下方的硅衬底就还露在外面。沟道端部是单晶硅，衬底也是单晶硅，两处都能起晶。于是，硅锗一边从沟道端部长出来，一边又从衬底向上长。

从衬底长出来的部分大小不一，恰好占了以后要放接触金属的地方。等翻过晶圆，再做隔离已经晚了。

imec 在 2026 年 VLSI 研讨会和同年 9 月的技术报告里介绍了从正面预先形成背面介质隔离层的做法（Frontside-formed BDI）。最初交替生长硅和硅锗、形成 Si/SiGe 超晶格时，先多长一层含锗量较高的 SiGe。这一层只暂时占住位置，后面还要去掉，所以叫牺牲层。

原来的流程里有一道工序，在上下两层栅极之间形成中间介质隔离层（MDI）。做这道隔离时，可以一并把那层富锗 SiGe 选择性地去掉，空出来的位置换成绝缘介质。这样能沿用已有的设备。等到外延生长底层源漏时，下方的硅已经被盖住了，硅锗就只从需要它生长的沟道端部长出来。

翻面后还要再做一道背面隔离。imec 同时优化了晶圆键合、减薄和背面接触刻蚀。与常规方案相比，底层 pFET 的接入电阻从 1,753 Ω·μm 降到 378 Ω·μm，驱动电流约为原来的 5 倍。与此前报告的数据相比，底层 pFET 的存活率从 45% 提高到 85%。这些数字反映的是整套流程的改进。

<figure><a href="/images/semiconductor-thin-films/cfet-bdi.svg" style="display:block"><img src="/images/semiconductor-thin-films/cfet-bdi.svg" width="760" height="324" alt="底层 pFET 源漏外延时，衬底裸露和预先隔离的差别" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 16</strong>　只看底层 pFET 的源漏区。A 中衬底也能起晶。B 中预先形成的蓝色隔离层阻止了这种生长。原报告把从 1,753 降至 378 Ω·μm 的指标称为接入电阻（access resistance）。 <a href="https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell" hreflang="en">imec · VLSI 2026</a></figcaption></figure>

<div id="在十几纳米的缝里调节阈值电压" aria-hidden="true"></div>

### 8.4 栅介质沉积顺序与阈值电压

同一块芯片里，有些电路要尽快开关，有些更在意关断时漏多少电。设计时需要几种阈值电压（Vₜ）不同的晶体管。过去常用的办法是改变栅极里功函数金属的种类和厚度，调节晶体管开始导通所需的栅压。

现在相邻两片悬空的硅纳米片之间只有十几纳米的空隙。上下两个表面都要先包上栅介质，再放进几层厚度不同的金属，留给后续填充的空间就很小了。

另一种做法是用 ALD 沉积极薄的氧化镧等材料，让镧（La）在 SiO₂ 和二氧化铪（HfO₂）的界面附近形成电偶极。正负电荷在这里稍稍错开，就会改变界面两侧的电势，进而调节阈值电压。用这种方法做多阈值电压（Multi-Vₜ）器件，还要决定在长栅介质的哪一步引入含镧材料。

放在最后做（Dipole-last），得先长好 HfO₂，再在上面沉积含镧材料，靠高温让镧扩散到靠近界面的位置。对已经做好的底层晶体管，多出来的这次加热可能超出热预算。放在最前面做（Dipole-first），后续分区图形化和刻蚀时，又容易伤到很薄的界面层。

imec 在 2026 年 VLSI 研讨会上报告了中置偶极子工艺（Dipole-middle）。先长一薄层 HfO₂，在上面沉积氧化镧，温和退火。去掉没有反应的含镧材料，再把 HfO₂ 补足，随后再次退火。这样，图形化时界面层已有保护，镧要扩散的距离也缩短了。

<figure><a href="/images/semiconductor-thin-films/dipole.svg" style="display:block"><img src="/images/semiconductor-thin-films/dipole.svg" width="760" height="304" alt="三种偶极子工艺中沉积氧化镧时的介质厚度" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 17</strong>　三栏都停在刚沉积氧化镧（金色）、尚未退火的时刻。A 直接沉积在 SiO₂ 上，B 先长一薄层 HfO₂，C 先把 HfO₂ 长足。 <a href="https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell" hreflang="en">imec · Fig. 5</a></figcaption></figure>

<div id="做到-16-nm-间距的钌互连" aria-hidden="true"></div>

### 8.5 16 nm 间距钌互连的半大马士革工艺

前面讲铜布线时，有一道很薄的阻挡层。铜容易向周围的介质扩散，往沟槽里填铜之前，得先在槽底和两侧铺好这层膜。把沟槽画在纸上，两边各描一道边，就能看出线宽缩小会遇到什么问题。槽宽可以减半，两道边的厚度却很难跟着减半。

当靠近晶体管的几层局部互连排到 18 nm、16 nm 甚至更小的金属间距时，有些结构里，阻挡层要占掉接近一半的沟槽截面积。余下的铜线已经窄到小于电子的平均自由程。电子在铜线表面和晶界处散射得更频繁，铜本身的电阻率也随之升高。

这时比较两种金属，要看在同样宽的沟槽里，各自能留下多大的导电截面，做成细线以后的电阻率又是多少。imec 研究的替代材料之一是钌（Ru）。钌不容易向周围介质扩散，在一些结构里可以省掉阻挡层。到了很小的线宽，做出来的钌线电阻有可能低于铜线。

换成钌，做导线的顺序也可以改。钌能直接干法刻蚀，所以上层导线可以沿用当年做铝线的办法。下方的通孔仍然要填，这样的组合叫半大马士革工艺（Semi-damascene）。

先往通孔里沉积金属，填满以后继续沉积，直到表面多出一整层足够厚的钌。接着，把这层钌直接刻成又高又窄的导线，最后才往线与线之间填绝缘介质。有些设计还特意在线间留出空气隙（Air-gap），以减小寄生电容。

<figure><a href="/images/semiconductor-thin-films/ru-flow.svg" style="display:block"><img src="/images/semiconductor-thin-films/ru-flow.svg" width="760" height="300" alt="填通孔、刻蚀钌线、填满介质或预留空气隙" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 18</strong>　1 填满通孔后继续沉积钌（深蓝）。2 金色硬掩模保护要保留的线。最后可以填满介质（3A），也可以留下封闭空气隙（3B）。下方蓝色横条是下层导线。 <a href="https://www.imec-int.com/en/articles/semi-damascene-metallization-inflection-point-back-end-line-processing" hreflang="en">imec · Fig. 1</a></figcaption></figure>

这里留的空气隙，和前面沉积绝缘膜时要设法避免的空洞，从截面上看有些相像。区别在于，填缝时意外封口，空洞留在哪里、留多大都很难控制。把空气隙用作绝缘结构，位置和大小就得在设计时确定下来。

这套流程的成本估计与传统铜双大马士革工艺相近。它还可以做全自对准通孔（FSAV）。填隙以后，利用不同材料对刻蚀反应的差别，选择性地去掉氮化硅，再对钌做适量的过刻蚀。这样，上下两层金属线的边界也参与限定通孔的位置。即使极紫外（EUV）光刻时上下层图形稍有偏移，通孔也不容易碰到旁边的线而引起短路。

在 2025 年国际互连技术会议（IITC）上，imec 报告了一组钌互连实验。研究人员采用图形反转，调整了 SiO₂ 填隙工艺，又修改了钌刻蚀的顺序，减少氮化硅（SiN）硬掩模的氧化，避免相邻导线之间留下金属桥。做出的钌线间距为 16 nm，平均单位长度电阻为 656 Ω/μm。这里的 16 nm 是从一条线的中心量到相邻线中心的距离。

<figure><a href="/images/semiconductor-thin-films/ru-pitch.svg" style="display:block"><img src="/images/semiconductor-thin-films/ru-pitch.svg" width="760" height="296" alt="相邻两条钌线中心之间的间距" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 19</strong>　16 nm 量的是相邻两条钌线中心之间的距离。线宽和线间空隙各占其中一部分。 <a href="https://www.imec-int.com/en/press/imec-demonstrates-16nm-pitch-ru-lines-record-low-resistance-obtained-using-semi-damascene" hreflang="en">imec · IITC 2025</a></figcaption></figure>

2026 年 3 月，imec 接收了 ASML 的 [EXE:5200](https://www.imec-int.com/en/press/imec-receives-worlds-most-advanced-high-na-euv-system) 高数值孔径极紫外光刻机（High-NA EUV）。用它研究间距更小的布线时，光刻完成后还得看高而窄的钌线能否刻得整齐，省去阻挡层后能否稳定沉积，以及填隙后相邻的线能否可靠绝缘。

<div id="硅沟道再薄下去会怎样" aria-hidden="true"></div>

### 8.6 二维沟道与分层制造的材料约束

沿着 imec 的路线图再往后看，到 [A2](https://www.imec-int.com/en/articles/introducing-2d-material-based-devices-logic-scaling-roadmap) 一类的远期节点，研究人员考虑的是沟道长度小于 10 nm 的器件。这里要分清两个尺寸。源极到漏极的方向量的是沟道长度，垂直于纳米片表面量的是沟道厚度。为了让栅极控制住更短的沟道，往往还得把纳米片做得更薄。

硅沟道厚度减到 10 nm 以下，继续减薄可能使载流子迁移率和导通电流明显下降。原本就只有几个原子厚的二维半导体，因而成了候选材料。imec 研究的一类材料是过渡金属硫族化合物（MX₂），例如用二硫化钼（MoS₂）做 n 型沟道，用二硒化钨（WSe₂）做 p 型沟道。

要把这样的薄膜做成一只可用的晶体管，光是往里面掺杂就很困难。硅器件常用离子注入把杂质送到指定深度，借此调节阈值电压、降低电阻。二维材料总共才几个原子厚，离子撞掉晶格里的原子，留下的缺陷就可能明显妨碍电荷输运。静电掺杂和表面掺杂都在研究中，怎样在量产中稳定控制掺杂效果仍有待解决。

接上金属电极也有困难。电子从金属进入半导体时，接触处可能有一道肖特基势垒。在硅上，可以在接触区重掺杂，再配合金属硅化物来降低接触电阻。换成几层原子厚的材料，这套做法很难照搬，源漏接触电阻往往偏高。

硅还有个方便之处，同一种材料既能做 nMOS，也能做 pMOS。现有的二维候选材料中，适合电子输运的，未必也适合空穴输运。如果采用上面的钼、钨两种化合物，就得在同一个 CFET 堆叠结构里分别长好两种半导体。长第二种材料时，温度和原料还得让第一种材料承受得住。

一种设想是先把二维材料用在性能要求相对宽松的平面器件上，积累成膜和接触工艺的经验，也让较早投产的产品分摊一部分研发成本。

imec 在 2026 年路线图中讨论的 [CMOS 2.0](https://www.imec-int.com/en/articles/cmos-20-revolution)，把工艺选择放到了整颗系统级芯片（SoC）上来考虑。芯片里各个模块对器件速度、布线密度和成本的要求不同，可以按功能分层，各层选用合适的器件结构和成膜工艺，做好以后再用高密度三维互连把它们接起来。这样，只有确实能从尺寸缩小中获益的部分，才需要用到最昂贵的先进工艺。

### 8.7 更低温度、更深结构与设备产能如何兼顾

假如要给堆叠器件最下层的狭缝包上一层介质，我会把平面、缝口和最深处放在同一张图里，横轴是每次供料的时间，纵轴是当地每周期长出的厚度。三条曲线分别从哪里开始变平，决定了每一步至少要等多久。再把下层晶体管处理前后的漏电和阈值电压标上去，才知道这段等待和加热能不能接受。

如果最深处迟迟不饱和，可以先改喷嘴和流路，再比较每小时能做出多少合格晶圆。如果希望只在一种材料上长膜，还要量旁边那种材料从第几轮开始冒出晶核。目标膜还没长够，邻面就已经起晶，选择性留给工艺的时间也就用完了。

做热氧化膜时，硅表面露在炉内，正好让氧化剂和它反应。到了 CFET，光是决定哪一小块硅该露出来，就得往后多想好几道工序。长底层源漏时，沟道端部的硅得露着，紧挨着它的硅衬底却要先用绝缘膜盖住。等晶圆翻过来，能留给背面金属接触的地方有多大，早在正面长硅锗时就已经定了。

<p style="font-size:.87em;color:var(--text);border-top:1px solid var(--rule);padding-top:1em">图 6、8、11、12、13 参考爱蛙科技《半导体 | 成膜设备》（2024 年 10 月 11 日）中的示意图绘制。图 6、8、12 的原图分别见第 20、10、9 页。</p>
