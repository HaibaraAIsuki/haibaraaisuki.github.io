---
title: "平坦化设备的知识整理"
description: "从铜互连讲起，看 CMP 设备怎样施压、选磨粒、判断终点和清洗晶圆。再读 imec 的截面与高度分布图，看看混合键合前的几纳米高差怎么量、怎么查。"
date: 2026-12-25
category: 半导体制造
tags: [CMP, 研磨液, 铜互连, 混合键合]
draft: false
---

在上一篇[《半导体成膜工艺的演变》](https://haibaraaisuki.github.io/zh/posts/semiconductor-thin-films/)的图 10 里，我用一条虚线交代了双大马士革工艺的最后一步。沿着这条线把多余的铜磨掉，沟槽里留下导线，通孔里留下铜塞。

现在把这条虚线遮住。

假设有两条相邻的沟槽，一条准备用来接电源，另一条接地。电镀结束，两条沟槽都填满了。可要是现在给其中一条通电，电流就能横着走到另一条去。要让它们分开，得把铜磨到哪里？

还有个麻烦。研磨时，晶圆正面朝下，紧贴着研磨垫。机台从哪里看得到那条虚线？

## 01 工艺概述与工作原理

### 1.1 先沿着铜走一遍

在绝缘膜上刻出两条沟槽，沿槽壁和槽底铺一层阻挡铜扩散的薄膜，再铺铜晶种层。通电以后，铜从晶种层上长出来。槽底有晶种，槽与槽之间的平地上也有。等沟槽填满，平地上已经盖了一层连续的铜。

把两条沟槽之间这块平地叫作**场区**。在图 1 左边，从 A 出发，沿着场区上方的铜就能走到 B。只要这座铜桥还在，介质做得再好也没用。

<figure><a href="/images/cmp-planarization/clearance.svg" style="display:block"><img src="/images/cmp-planarization/clearance.svg" width="760" height="289" alt="相邻两根铜线从连续铜膜，到场区露出导电阻挡层，再到介质露出的三幅剖面" loading="eager" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 1</strong>　从 A 走到 B。中图的铜桥已经断开，深蓝色的导电阻挡层仍连成一片。右图才把这两条路径都切断。为看清层次，图中把薄膜厚度放大了，晶种层并入铜层。　文中图片均可点开放大，示意图尺寸不按比例。</figcaption></figure>

这里选用导电的钽系阻挡层。磨到中图时，两根铜线之间还能沿着这层薄膜通电。继续去掉场区的阻挡层，露出绝缘介质，同时保住槽底和侧壁的阻挡层，才能得到右图的截面。至于两根线在整颗芯片上有没有别的通路，还得看版图和电测。这里先只看这个截面。

### 1.2 研磨垫怎样够到高处

把晶圆翻过来，正面压在一块带有沟槽的研磨垫上。让垫和晶圆相对滑动，再往接触区送入研磨液。液体里的化学成分改变材料表面，垫面和磨粒在接触处带走材料，流动的液体把产物送出去。这种做法叫**化学机械平坦化**（chemical mechanical planarization），也常叫化学机械抛光（chemical mechanical polishing），两种叫法都缩写为 CMP。

假如高处和低处每分钟都磨去相同的厚度，过一分钟，高低差还和原来一样。要把台阶磨平，至少要有一段时间，**高处磨得比低处快**。所以拿到一张写着“每分钟去除 200 nm”的报告，我想先问一句，这个数是在哪儿量的？

## 02 工艺目的与加工对象

### 2.1 量膜厚和量台阶，量的是两件事

在一块有台阶的表面上，沿轮廓均匀地长一层绝缘膜。高处和低处的水平面都长了 100 nm，膜厚可以很均匀，原来的台阶却还在。再做一层布线，这个台阶就会影响光刻胶的厚度和曝光时的对焦。光刻能容许的离焦范围有限。即使机台调好了整片晶圆的高度，一个曝光区域里相邻图形仍可能一处清楚，另一处失焦。

换成图 1 的铜线，又多了一个要求。场区的铜要清干净，槽里的铜要留够。假设一段铜线的宽度和长度不变，横截面原来近似矩形。若平均厚度从 100 nm 减到 80 nm，暂时把电阻率当作常数，按电阻与截面积成反比来算，这一段的电阻会变成原来的 100 ÷ 80，也就是 1.25 倍。

### 2.2 同样低下去，参照面在哪里

<figure><a href="/images/cmp-planarization/profiles.svg" style="display:block"><img src="/images/cmp-planarization/profiles.svg" width="760" height="266" alt="宽铜线中央的凹陷和密集布线区的介质侵蚀使用不同的高度基准" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 2</strong>　左边先把标尺搭在铜线两侧的介质上。右边把标尺的一端移到布线区外。两次读数可以同时存在。</figcaption></figure>

左图里，宽铜线中间低于旁边的介质，这个高度差叫**铜凹陷**（dishing）。右图里，连铜线之间的介质也磨低了。拿图形区外的介质作参照，量到的是**介质侵蚀**（erosion）。如果只在右图内部量铜和介质的高低差，两者一起下降的那一截就漏掉了。

[一项铜 CMP 图形试验](https://jos.ac.cn/article/doi/10.1088/1674-4926/30/4/046001)在所用工艺条件下观察到，铜线或间距变宽时，铜凹陷增大。图形密度升高时，介质侵蚀加重。所以设计测试图形时，要把线宽、间距和邻近区域的布局记下来。只写一个平均去除速率，下一批人很难重现实验。

## 03 设备组成与系统架构

### 3.1 抛光台上同时有哪几处接触

从上往下看一台旋转式 CMP 设备。大圆盘是抛光台，台上贴着研磨垫。偏离圆心的研磨头夹持晶圆背面，让正面朝下。抛光台转，研磨头也转，头还可以沿半径方向摆动。喷嘴在研磨头前方供液。转到另一边，有一只小盘也压在垫上。

<figure><a href="/images/cmp-planarization/platen.svg" style="display:block"><img src="/images/cmp-planarization/platen.svg" width="760" height="411" alt="旋转式抛光台俯视图，研磨头、供液喷嘴、金刚石修整盘和排液口分列不同位置" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 3</strong>　晶圆藏在研磨头下。右侧小盘接触的是研磨垫。沿着垫的转向看，经过喷嘴的一块垫面接下来会进入晶圆下方。</figcaption></figure>

小盘是修整器。晶圆在磨，垫面本身也在变。原来突出的微小凸起逐渐磨钝，孔隙里会积存碎屑。即使压力和转速的设定值一天没变，下午的去除速率也可能跟上午不同。修整盘上的金刚石划过垫面，去掉一部分旧表层，重新露出能参加接触的微凸体。

把一台机的供液、修整和清洗也画进去，就能看出三条不同的去向。新鲜研磨液从供液系统流向垫面，旧液和磨屑进入废液管路，晶圆带着尚未洗掉的颗粒进入湿式搬运区。修整器不能代替清洗机，它根本没碰到晶圆。

### 3.2 晶圆背面为什么要隔一张膜

设想用一块刚性平板抵住晶圆背面，往下压。假如晶圆上两处的厚度相差一点，较厚的一处会先把垫子压下去。即使这两处正面原本有同样厚的铜，最后也可能一处铜先清完，另一处还有残留。

把刚性压头下面的一部分换成柔性膜，用气压通过膜片把载荷传给晶圆。背面微小的高度差可以由膜片变形来适应。再把气腔沿半径分成几个同心区，就有机会分别调整中心和外圈的载荷。

<figure><a href="/images/cmp-planarization/head.svg" style="display:block"><img src="/images/cmp-planarization/head.svg" width="760" height="355" alt="多区研磨头横剖面，中心腔及两侧对称的外圈气腔经柔性膜压住晶圆，保持环另行加载" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 4</strong>　左右两格外圈气腔属于同一个环形区。中间的箭头压晶圆，最外侧的箭头压保持环。图中蓝色膜片贴着晶圆背面，铜面向下。</figcaption></figure>

晶圆外面的保持环首先得挡住晶圆，防止它从研磨头里滑出去。还有一个容易忽略的作用。研磨垫在晶圆下面受压，到了晶圆边缘，载荷突然消失，垫面会在这里弯曲。让保持环也压住外侧的垫面，就可以改变这段弯曲发生的位置和程度。

环和晶圆之间仍有间隙。环磨损了、底面不平了，边缘压力分布也会变。[浮动研磨头的边缘试验](https://www.jstage.jst.go.jp/article/jjspe1986/66/9/66_9_1472/_article/-char/en)和 [MIT 的接触模型](https://mtlsites.mit.edu/annual_reports/2010/wafer-level-cmp-modeling/)都说明了这一点。只看外圈磨得慢，还不知道保持环压力该往哪个方向调。

### 3.3 研磨液里的磨粒怎么选

把图 1 的左图和中图摆在一起。开始时，研磨头下面铺满了铜。快磨完时，场区露出了钽系阻挡层，沟槽里还留着铜。假如手里有一瓶磨铜特别快的研磨液，到了这一步，还敢让它照原来的速度磨吗？

挑磨粒之前，先写下两个材料的名字。一个是眼下要去掉的，另一个是露出来以后要尽量保住的。在相同条件下，把前者的去除速率除以后者的去除速率，就得到这两种材料之间的**选择比**。写成“铜对钽”和“钽对铜”，分子、分母正好颠倒。设备换到下一道工序时，连希望这个比值大些还是小些都可能改变。

**二氧化硅（SiO₂）。** 先看最容易让人疑惑的一种搭配。要磨二氧化硅绝缘膜，研磨液里为什么也放二氧化硅？膜长在晶圆上，磨粒分散在液体里。研磨垫把载荷传到一颗颗磨粒，颗粒在膜面上滑过，接触处的表层就有机会被带走。即便化学式相同，它们在这里也各有各的用处。

做层间绝缘膜平坦化时，可以选[胶体二氧化硅](https://doi.org/10.1149/2162-8777/ac3e44)。这类颗粒能做得接近球形，粒径分布较窄，在合适的液相中也容易保持分散。工程师关心这些性质，是因为一群大小相近的磨粒里，偶尔混进一团特别大的颗粒，它就可能先碰到晶圆，在局部承受更大的力。平均粒径看起来没变，划痕却多了。

**氧化铝（Al₂O₃）。** 回到铜互连。铜表面在研磨液里会形成一层反应产物。要让新鲜的铜继续露出来，得把受力处的这层东西带走。氧化铝硬度高，可以在铜研磨中承担这部分机械作用。代价是粗颗粒和团聚体可能在较软的铜面上留下深划痕。换一种液相添加剂，颗粒间的吸引和排斥也会变，所以还得检查[配液后氧化铝的分散状态](https://doi.org/10.1149/1.2335982)。

把铜磨到露钽以后，问题又变了。[Jindal 等人做过一组铜和钽的对照试验](https://www.jstage.jst.go.jp/article/kona/25/0/25_2007010/_pdf#page=6)。在他们选用的条件下，较小的气相二氧化硅颗粒靠静电作用围在氧化铝颗粒外面，减弱了氧化铝对铜的研磨作用。结果，铜和钽的去除速率反而接近了。想让两种已经露出的材料一起往下走，这时让铜磨得慢一点，正合用。

**二氧化铈（CeO₂）。** 换到浅沟槽隔离，沟槽里填的是二氧化硅，槽外有一层用来挡住研磨的氮化硅（Si₃N₄）。先露出氮化硅的地方得等一等，让别处多余的二氧化硅也能清干净。这时希望二氧化硅对氮化硅的选择比高。

为什么会想到用铈？[一种常用的解释](https://www.sciencedirect.com/science/article/abs/pii/S0927775723016357)是，二氧化铈颗粒表面的活性位点能和二氧化硅表面形成 Ce–O–Si 键。颗粒滑动时，这种短暂的连接有助于带走表层材料。再用[合适的添加剂](https://www.sciencedirect.com/science/article/pii/S0167931713006266)抑制氮化硅的去除，就能把两种膜的速率拉开。颗粒和表面结合得牢也有另一面，研磨结束以后，残留的含铈颗粒可能更难洗掉。

怎么知道磨粒选对了？假设两套研磨液都能在一分钟内磨掉 100 nm 二氧化硅，同一分钟里，甲能磨掉 10 nm 氮化硅，乙只磨掉 2 nm。两者的选择比分别是 10 和 50。假如有一处氮化硅提前露出 6 秒，按这个速率估算，甲会让它损失 1 nm，乙只损失 0.2 nm。若只拿二氧化硅试片来比，这个差别一点也看不出来。

这组数只用来演算。真要选用，还得把两种液体放到带沟槽的测试片上，量槽内氧化物有没有凹下去，数一数清洗后还剩多少颗粒和划痕。选择比是**整套研磨条件**下量到的结果，单看磨粒瓶上的化学式定不下来。

### 3.4 研磨液怎样进入晶圆和垫的接触区

氧化硅、钨和铜的工位可以各走自己的供液管路。到了使用点，再按工艺要求混合、过滤和供液。假如上游配液罐里的粒径分布合格，而晶圆上的划痕突然增加，可以在罐出口和机台喷嘴各取一份样，比较[大颗粒的数量](https://lifesciences.entegris.com/content/dam/web/resources/white-papers/whitepaper-multivariable-process-monitoring-to-enhance-cmp-yield-11417.pdf#page=4)。流量计告诉你每分钟送来了多少液体，颗粒在路上有没有团聚，还得另外量。

<figure><a href="/images/cmp-planarization/pad.svg" style="display:block"><img src="/images/cmp-planarization/pad.svg" width="760" height="365" alt="网格槽和同心圆槽的俯视图，以及金刚石修整器在垫面恢复微凸体的剖面示意" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 5</strong>　上面两种大沟槽给液体留出通道。下面把一小块垫面放大，观察实际承载的微凸体。两排图的尺度不同。</figcaption></figure>

垫面上肉眼可见的网格槽或同心圆槽，主要影响液体怎样进入和离开接触区。把一小块槽间的垫面放大，还能看到细小的凸起。研磨时，载荷集中在其中一部分凸起上。换了槽型，液体的更新可能变快。换了修整条件，实际接触的凸起数也可能改变。二者都能改变去除速率，排查时要分开做对照。

## 04 第一性原理

### 4.1 同一块垫，为什么既要能变形，又不能太软

先把材料换成同一种膜，排除铜和阻挡层反应速度不同的影响。在膜上做一道高台阶，用一块有弹性的垫压上去。若垫子暂时跨过凹处，载荷就主要落在凸处。台阶越磨越低，原先接触不到的区域也开始承载，高低两处的去除速率逐渐接近。

<figure><a href="/images/cmp-planarization/contact.svg" style="display:block"><img src="/images/cmp-planarization/contact.svg" width="760" height="278" alt="同一台阶上，垫子跨过低处和垫子陷入低处两种情况下的接触范围" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 6</strong>　把垫画在上方，便于对照高低处。红色短线标出承载位置。右图的低处也参加了研磨，高低差就更难消掉。</figcaption></figure>

这和上一章的柔性膜并不矛盾。跨过整片晶圆看，希望背面的膜能适应缓慢变化的厚度。缩小到一根铜线的宽度，又希望正面的垫别完全陷进凹处。工程师可以组合较硬的工作层和较软的支撑层。台阶有多宽、垫有多厚、压力有多大，都会改变结果。

### 4.2 铜碰到研磨液以后发生了什么

以一类含氧化剂和缓蚀剂的铜研磨液为例。铜表面发生氧化，缓蚀剂可以吸附在表面，抑制铜继续溶解。垫面带着磨粒滑过受力处，表面的反应层或保护层被局部破坏，新露出的铜继续参与反应。络合剂可以帮助铜离子留在溶液里，流动的研磨液带走产物。

凹处受到的机械扰动较少，保护层更容易保留下来。若单靠浸泡就能很快溶掉铜，槽里的铜也会跟着损失。反过来，保护层太难去掉，凸处也磨不动。可以把两块同样的铜试片分别做静态浸泡和带载研磨，比较两者的厚度变化，看看这套化学体系能把两种情况拉开多远。

这是[铜 CMP 的一种反应模型](https://www.mdpi.com/2079-9268/11/1/2)。改变研磨液的组成，主导反应也会变。不能把它原样套到二氧化硅或钨上。

### 4.3 转速表上的数，怎样变成每秒磨掉的厚度

先看一层连续、成分相同的膜。把一小段稳定时间内的厚度去除速率记作 R，局部平均接触压力记作 P，研磨垫与晶圆在该处的相对滑动速度记作 v。常用的 Preston 经验式写成

$$
R = K P v
$$

若 R 和 v 都用米每秒，P 用帕，系数 K 的单位就是帕的倒数。把两块面在同一点的速度矢量相减，取它的大小，才得到 v。抛光台每分钟转多少圈，还没有告诉你接触点离转轴有多远，也没有算上晶圆自己的运动。

在垫面状态、材料和供液条件近似不变、经验式适用的范围里，局部压力少了十分之一，模型预计当地速率也会少十分之一。这个推断可以反过来用吗？假如速率真的下降了十分之一，能否据此认定气压低了？先记下这个问题，等第七章拿到测量数据再判断。

## 05 完整工艺流程

### 5.1 一片晶圆进来，先记下两处膜厚

回到刚做完电镀的那片晶圆。在中心和外圈各找一块相同的测试图形，量的都是沟槽外、阻挡层上方的铜厚度。下面用一组教学数据，算算这两个位置能不能同时磨完。

上片前，测得中心有 240 nm 的场区铜，外圈有 252 nm。装载机械手送入干燥的晶圆，研磨头从背面接住它。确认供液和垫面状态后，研磨头带着晶圆落到垫上，开始去掉大部分铜。

为了先看清时间关系，假设中心每秒去掉 4.0 nm，外圈每秒去掉 3.6 nm，各点只算到当地场区的铜刚好清完。中心需要 240 ÷ 4.0 = 60 秒。外圈呢？

<figure><a href="/images/cmp-planarization/timing.svg" style="display:block"><img src="/images/cmp-planarization/timing.svg" width="760" height="383" alt="中心场区铜厚度从 240 纳米降至零用时 60 秒，外圈从 252 纳米降至零用时 70 秒" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 7</strong>　在第 60 秒处竖着读图。中心场区刚露出阻挡层，外圈还剩 36 nm 铜。两条线各自停在清铜时刻，图中没有给出清铜后的材料损失。</figcaption></figure>

<link rel="stylesheet" href="/code/cmp-planarization.css">

<section id="cmp-time" hidden aria-label="图 7 的互动算例">
  <div class="labtitle"><label for="cmp-seconds">拖一拖，试着选个停机时刻</label><output id="stamp" for="cmp-seconds">60 秒</output></div>
  <input id="cmp-seconds" type="range" min="0" max="70" value="60" step="1" aria-valuetext="60 秒">
  <div class="preset">
    <button type="button" data-t="0">进片</button>
    <button type="button" data-t="30">30 秒</button>
    <button type="button" data-t="60" aria-pressed="true">60 秒</button>
    <button type="button" data-t="70">70 秒</button>
  </div>
  <div class="readings" aria-live="polite" aria-atomic="true">
    <div><span>中心</span><div class="track"><div id="barC" style="width:0%"></div></div><output id="center" for="cmp-seconds">0 nm</output></div>
    <div><span>外圈</span><div class="track"><div id="barE" style="width:14.2857%"></div></div><output id="edge" for="cmp-seconds">36 nm</output></div>
    <p id="hint">中心场区刚好清铜，外圈还剩 36 nm。两根线都已经分开了吗？再看一眼图 1 的中图。</p>
  </div>
  <div class="labnote">两条色带用相同的比例表示场区剩余铜厚度。读数到零为止，槽内铜的损失需另测。</div>
</section>

<script type="module" src="/code/cmp-planarization.js"></script>

外圈需要 252 ÷ 3.6 = 70 秒。第 60 秒就停，外圈可能还连着一片铜。做到第 70 秒，中心已经多接触了垫子 10 秒。能不能说中心的铜线就多磨掉了 40 nm？

不能。中心场区接触的材料已经换成了阻挡层，铜只留在沟槽里，接触压力也重新分布了。先前量到的 4.0 nm/s 只描述连续铜膜。拿它乘以 10 秒，会把场区清铜的速率错用到槽内铜线上。

### 5.2 研磨头挡住了正面，终点信号从哪里来

在旋转的抛光台里装一只探头，在研磨垫上留一个透光窗。窗口转到晶圆下面时，光束照到正在研磨的那一面。材料由铜变成阻挡层，或从阻挡层变成介质，反射光谱会发生变化。把多次经过同一类位置的信号排在一起，就有机会看出什么时候开始露底。

<figure><a href="/images/cmp-planarization/endpoint.svg" style="display:block"><img src="/images/cmp-planarization/endpoint.svg" width="760" height="322" alt="从研磨垫下方透过窗口测量反射光，或用线圈感应连续导电膜中的涡流" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 8</strong>　左图追踪穿过窗口又返回的光。右图的线圈和铜不接触，铜膜中的感应电流会改变探头的电磁响应。两幅图是不同的测量方案。</figcaption></figure>

铜还比较厚的时候，可以利用它导电的特点。线圈产生交变磁场，连续铜膜里出现涡流，涡流产生的磁场反过来影响探头。对给定的膜系和探头间距做过标定，就可以跟踪铜膜减薄的过程。等到铜膜断成一条条线，电流能走的路径变了，原来的厚度标定也要重新检验。

还有一种办法是盯着电机。晶圆表面换了材料，摩擦状态可能随之改变，驱动电机所需的转矩会变化，振动信号也可能变化。但垫面状态、压力和供液同样会影响摩擦。看到一次转矩拐点，不能据此指出外圈哪一根铜线旁还残着铜。

[Applied Materials 的一款三盘式设备](https://www.appliedmaterials.com/us/en/product-library/reflexion-lk-cmp.html)提供宽带光谱和涡流等检测手段。实际选择跟所磨的膜层有关。要判断一个信号能不能用，先拿几片同版图的晶圆，在信号变化前后分别停机，洗净后测残铜和剖面，再把结果对回信号出现的时刻。

### 5.3 最后几秒怎么安排

一种分步做法是先快速去掉大部分铜，留下一层可控制的薄铜，再换到清铜步骤，最后处理场区的阻挡层。前段主要关心单位时间能去掉多少铜。越接近图 1 中间那幅图，就越关心已经露底的地方还能承受多少损失。这几个任务可以分配给不同的抛光台，具体分法取决于材料和设备。

把图 7 的算例再往前推一步。假设另外量过几片同样的晶圆，发现中心宽线在第 68 秒就会超过允许的凹陷，而外圈要到第 70 秒才清干净。即使计时器能精确到毫秒，也找不到一个让两处都合格的停机时刻。此时需要减小各处清铜时间的差距，或者降低先清完区域后续的材料损失。

### 5.4 为什么从湿的研磨垫上出来，还要干着离开机台

刚离开垫面的晶圆上有研磨液、磨粒和反应产物。让它先干一遍，颗粒会更难清掉。为此，晶圆要保持湿润地转入清洗区。先冲走大部分残液，再刷洗、漂洗，最后干燥。到这里，装载机械手才重新接到一片干燥晶圆。这就叫“干进干出”。

<figure><a href="/images/cmp-planarization/clean.svg" style="display:block"><img src="/images/cmp-planarization/clean.svg" width="760" height="289" alt="从干片上片，经带液研磨、保湿转送、双面滚刷和漂洗干燥，到干片出片" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 9</strong>　两只滚刷分别接触晶圆正反面。正面沾过研磨液，背面也可能在搬运和夹持时带上颗粒。图中只画一种清洗配置。</figcaption></figure>

滚刷可以同时清洗两面，笔刷可以在局部扫过。刷子本身也会带走、积存和重新释放颗粒。如果研磨后检查到一排划痕，既要查磨粒是否团聚，也要查[刷洗过程有没有引入新缺陷](https://www.sciencedirect.com/science/article/abs/pii/S0167931722001022)。只检查供液罐就会漏掉后半段。

清洗还会限制整机的出片速度。假设两个研磨头并行工作，每个头每 60 秒交出一片，平均每分钟就有两片要洗。若清洗区只有一条通道，每 40 秒才能接下一片，一小时最多接 90 片。研磨端能交出 120 片，多出来的 30 片怎么办？湿式暂存区早晚会排满，研磨头只好等清洗机。算整机产能时，得一路算到干片出机。

出片时，再回到先前标过坐标的中心和外圈。查场区有没有残铜或残留阻挡层，量宽线凹陷和图形区侵蚀，再看颗粒、划痕和腐蚀。对有专用测试结构的晶圆，还可以测相邻梳齿之间的漏电和一长串导线的电阻。前者帮我们找不该有的连接，后者帮我们检查本来该保住的线。

## 06 技术发展与历史演进

### 6.1 铜互连出现以前，为什么已经有人在研究 CMP

先回到铝布线。铺上一层金属，用光刻定义导线，再刻掉线与线之间的金属。做完这一步，铝线高出周围的表面。盖上绝缘膜，下面的台阶还会反映到上面。下一层要开孔、对焦、再铺金属，前一层留下的起伏就成了下一层的工艺条件。

想一个最直接的办法。先多沉积一些绝缘膜，再把整片向下刻回去。若凸处和凹处的刻蚀速率一样，台阶仍在。可以先用能填低处的材料把表面找平，再把这个轮廓转移到下层。但填多厚、两种材料刻得有多快、图形的疏密怎样变化，都会影响最终剩下多少膜。

[IBM 在 1989 年 IEDM 发表的工作](https://research.ibm.com/publications/a-new-planarization-technique-using-a-combination-of-rie-and-chemical-mechanical-polish-cmp)就把反应离子刻蚀和 CMP 结合起来，用在 16 Mb DRAM 的浅沟槽隔离上。把这两步配合起来，研究人员减轻了厚膜沉积和回刻时的误差累积。芯片上隔离区的大小、疏密各不相同，几处表面都能磨平。这里填进沟槽的是绝缘材料，目的恰好是把相邻器件隔开。

### 6.2 换成铜，研磨开始决定导线的边界

做铝线时，先有一片金属，再去掉不需要的部分。换成铜，沿用铝常用的含卤素干法刻蚀工艺，生成的[卤化铜不易挥发](https://lampz.tugraz.at/~hadley/semi/books/MKSHandBook.pdf#page=182)，很难靠真空系统把产物抽走。把次序调过来，先在介质里刻出线槽，再填铜，就可以用介质的侧壁决定铜线的宽度。代价是槽口上方留下一整片金属，得靠研磨把它清干净。

双大马士革工艺把水平方向的线槽和通往下一层的孔一起准备好，再铺阻挡层、晶种层并电镀填充。电镀要把最难填的位置也填实，CMP 却希望不同位置多出来的铜尽量一样厚。电镀完成后那张场区厚度图，正是两道工序交接时值得保留下来的证据。

[IBM 研究人员回顾这段开发过程](https://research.ibm.com/blog/20years-cuwires)时，特意区分了几个阶段。1993 年的研究展示了多层铜布线的可行性。到 1995 年，双大马士革方案取得了产品级的初步验证数据。经过进一步开发和鉴定，IBM 在 1997 年 9 月宣布了可制造的铜互连 CMOS 技术。沟槽里能长出铜，离整颗芯片可以投产，还有良率、可靠性和封装后的应力测试要过。

### 6.3 把圆盘拉直，会不会磨得更均匀

旋转盘上，离转轴越远的点，垫面的线速度越大。把垫子做成一条连续运动的皮带，工作段上各处的带速就容易做得一致。还有一种机械结构，让晶圆背面靠在工作台上，研磨轮从正面进给。三种结构让工具和晶圆相对运动的方式不同，也把均匀性问题交给了不同的部件。

<figure><a href="/images/cmp-planarization/machines.svg" style="display:block"><img src="/images/cmp-planarization/machines.svg" width="760" height="277" alt="旋转盘、直线皮带和背面支承研磨轮三种结构的运动与加载方式" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 10</strong>　左图看相对转动，中图看皮带工作段下方的支承，右图看研磨轮的垂直进给和晶圆背面的基准。三幅图按运动方式并列。</figcaption></figure>

带速一致，只解决了垫面运动的一部分。晶圆本身还会转，带下的支承也会影响接触压力。研磨轮可以控制垂直进给，但若只按背面基准进给，硅片本身的厚度差就可能转成正面剩余膜厚的差异。选设备时，最后还得把同一批图形的进片厚度、出片轮廓和缺陷放在一起比较。

直线皮带式设备进过生产线吗？[Lam Research 在 1999 年的公告](https://newsroom.lamresearch.com/1999-07-07-Lam-Research-Corporation-Announces-Multiple-TeresTM-CMP-System-Order-From-Amd-For-0-18-Micron-STI-Direct-Polish)记载，AMD 为 0.18 μm 浅沟槽隔离直接抛光订购了多套 Teres 系统。公告还给出了奥斯汀 Fab 25 第一台设备在评估期间和获准投产后的运行记录。Lam 的[年度报告](https://www.sec.gov/Archives/edgar/data/707549/000070754901500016/form10k.htm)也写明了这套系统使用高速皮带。所以，读到某款皮带机没能量产，先看清楚是哪一款、磨的哪一层。这里有记录的是隔离工艺，换成铜互连还要另做验证。

## 07 工程问题与解决方案

### 7.1 同样剩 36 nm 铜，先查电镀还是先查研磨头

回到第 60 秒。中心的场区铜已经清完，外圈还剩 36 nm。有人提议把研磨头外圈的气压加大一点。先别改设定，把来料的厚度图找出来。

下面两片晶圆的中心都从 240 nm 开始，每秒磨掉 4.0 nm。只换掉外圈的来料厚度和去除速率。试着只看图 11 最右边一列，判断哪一片的外圈磨得慢。

<figure><a href="/images/cmp-planarization/diagnosis.svg" style="display:block"><img src="/images/cmp-planarization/diagnosis.svg" width="760" height="330" alt="两组外圈厚度数据，甲从 276 降到 156 再到 36 纳米，乙从 252 降到 144 再到 36 纳米" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 11</strong>　把最左边和中间两列遮住，两片看起来一模一样。把遮挡拿掉，分别算前 30 秒磨掉了多少铜。</figcaption></figure>

甲片外圈在 30 秒里从 276 nm 降到 156 nm，磨掉 120 nm，每秒 4.0 nm，和中心一样快。它在进机时就多了 36 nm。应先查电镀之后的厚度分布、测点位置和进片分组。若需要在 CMP 端补偿，也得先确认这种来料轮廓能否稳定复现。

乙片外圈在 30 秒里从 252 nm 降到 144 nm，磨掉 108 nm，每秒 3.6 nm。它进机时比中心多 12 nm，又在 60 秒里比中心少磨了 24 nm。两项相加，恰好也是 36 nm。第五章跟着走的就是乙片。

这一回，压力偏低的解释还成立，垫面状态、研磨液更新和相对速度的变化也都说得通。仅凭 3.6 nm/s 这个结果，分不出 Preston 式里的哪一项变了。

### 7.2 要怎样做对照，才敢去动保持环

第一步，用同一套坐标把进片、短时研磨和出片的测点对齐。用同批、同版图的匹配试片分别停在不同时间，确认测量时场区仍有连续铜膜。用相同标定量膜厚，记录重复测量的离散程度。若量测误差就足以解释两片的差别，先查量测。

第二步，把同一种测试图形放到不同半径，再把不同线宽和密度的图形放到同一半径。如果许多图形都在相近半径出现低速带，优先查研磨头的分区载荷、保持环磨损和垫面接触。如果同一颗芯片里总是宽线凹下去，换个半径仍跟着那组宽线走，就要优先检查版图和局部过磨。两种因素也可能叠加。

第三步，保留原工艺作对照。在已验证的设备范围内，每次只改变一个设定，例如只动外圈气腔，保持环载荷先不动。再做一组只改变保持环载荷的对照。比较外圈速率曲线变化的位置和宽度，同时看中心、宽线凹陷、密集区侵蚀和划痕。若改变环载荷后，异常仍紧跟某一组图形，原先“主要由环引起”的判断就得重新检查。

最后把时间算回来。乙片若只把外圈速率从 3.6 恢复到 4.0 nm/s，清完 252 nm 仍需 63 秒。第 60 秒还剩 12 nm，正好是来料多出的那一截。看到这 12 nm，不能说刚才调压完全没用。

### 7.3 多等几秒会把问题带到哪里

若把整片的研磨时间一律延长，最早清完场区铜的地方就要承受更长的后续研磨。宽线中央可能继续下陷，密集布线区的介质也可能多损失一层。只看残铜缺陷的数量，延时后的结果似乎更好。把线阻和剖面放回来，才知道这几秒里额外磨掉了什么。

可以把验收条件写在同一根时间轴上。所有目标位置都清干净的最早时刻，给出可接受时间的下限。任何一个受保护区域刚要超限的时刻，给出上限。两者之间还要留出量测误差、停机延迟和片间波动的余量。下限已经超过上限时，继续调计时器就解决不了问题了。

## 08 技术前沿与未来方向

### 8.1 铜面低几纳米，怎么还能接通

第二章说，铜比周围介质低下去，要当心线阻变大。现在把晶圆送去做混合键合，工艺要求里却会特意留出几纳米的凹入量。同样拿一把尺子搭在铜两边，为什么这一次要把铜磨低一点？

先看 [imec 给出的晶圆对晶圆键合流程](https://www.imec-int.com/en/articles/path-high-density-front-and-backside-wafer-connectivity)。两片晶圆都做好了晶体管和金属布线。最外面一层介质里埋着铜焊盘。一片翻过来，和另一片面对面，先要让两边的介质贴牢，最后还要让相对的铜焊盘导通。这就是混合键合。

<figure><a href="/images/cmp-planarization/imec-hybrid-flow.jpg" style="display:block;max-width:1164px;margin-inline:auto"><img src="/images/cmp-planarization/imec-hybrid-flow.jpg" width="1164" height="312" alt="两片晶圆的介质在室温下贴合，凹入的铜焊盘在退火后连接起来" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 12</strong>　先看中间那幅图。浅蓝色的介质已经贴合，红色铜焊盘之间还有一道白缝。右图经过退火，这道缝合上了。图中间隙为示意。<span class="source-credit" style="display:block;margin-top:.35em;font-size:.93em"><a href="https://www.imec-int.com/en/articles/path-high-density-front-and-backside-wafer-connectivity">imec · 晶圆正背面互连，原图 4</a></span></figcaption></figure>

若铜先凸出来，它会把旁边的介质顶开。如果两片晶圆上的铜各比介质低 2 nm，假定两边介质已贴合，两个铜面之间就隔着 4 nm。升温时，[铜的热膨胀系数比周围介质大](https://www.mdpi.com/1996-1944/16/23/7481)，两个铜面有机会靠近，接触后在退火过程中形成连接。要是两面一共退得太深，退火也可能补不上这段距离。

把上面的示意图换成一张真实截面。下图来自 [imec 的 400 nm 间距试验](https://www.imec-int.com/en/articles/wafer-wafer-hybrid-bonding-pushing-boundaries-400nm-interconnect-pitch)。沿着中间的虚线从左往右看，数一数它穿过了几对焊盘。

<figure><a href="/images/cmp-planarization/imec-400nm-chain.jpg" style="display:block;max-width:831px;margin-inline:auto"><img src="/images/cmp-planarization/imec-400nm-chain.jpg" width="831" height="609" alt="400 纳米间距的铜互连截面，虚线穿过上片焊盘 PADT 和下片焊盘 PADB 的接合处" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 13</strong>　虚线标出原来的键合界面。挑一列从上往下读，依次经过上片金属线 M1T、通孔 ViaT、上焊盘 PADT、下焊盘 PADB、通孔 ViaB 和下片金属线 M1B。<span class="source-credit" style="display:block;margin-top:.35em;font-size:.93em"><a href="https://www.imec-int.com/en/articles/wafer-wafer-hybrid-bonding-pushing-boundaries-400nm-interconnect-pitch">© imec · 400 nm 晶圆键合，原图 3</a></span></figcaption></figure>

400 nm 量的是相邻焊盘中心之间的横向距离。前面说的几纳米，量的是键合前铜面相对介质的垂直高度差。图 13 是键合、退火之后才切开的。你能从中找到接合的位置，却没法倒推出它上机前究竟凹了几纳米。这个数必须赶在两片晶圆贴合以前量。

### 8.2 一颗焊盘低了，先看它的邻居

怎么量这几纳米？用原子力显微镜（AFM）的探针在表面扫过去，先经过介质，再经过铜面，就能读出一条高度轮廓。要看一整片晶圆，测点越多，花在扫描上的时间越长。

日立和 imec 的 [Kasai 等人做过一组对照](https://imec-publications.be/entities/publication/4acf2002-557c-4837-b7c5-50b7dc1c2656)。他们在扫描电子显微镜（SEM）里从四个方向收集背散射电子。表面有坡度时，朝向不同探测器的信号会有差别。研究人员从这些差别估计坡度，沿着焊盘表面把高度变化累加起来，再用 AFM 的结果校准。

<figure><a href="/images/cmp-planarization/imec-layout.png" style="display:block;max-width:1335px;margin-inline:auto"><img src="/images/cmp-planarization/imec-layout.png" width="1335" height="546" alt="同一区域的扫描电镜和原子力显微镜铜焊盘高度图，左侧空白带附近的焊盘高度偏低" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 14</strong>　每个色块对应一颗焊盘，色标的零点是周围介质的高度。沿蓝框向上看，空白带两侧有不少青蓝色的点。左右两种量法都看到了这个趋势。<span class="source-credit" style="display:block;margin-top:.35em;font-size:.93em"><a href="https://imec-publications.be/server/api/core/bitstreams/dd965c53-a407-4901-a6b2-d0b5f3115f27/content#page=8">H. Kasai 等，SPIE 2024 · imec 论文库，第 8 页原图 4.3</a></span></figcaption></figure>

图 14 里有两种白色，含义相差很远。蓝框里的长条标着 Blank pad area，版图上原本就没有排焊盘。左图靠上还有几段标着 Missing pads 的白格，右图对应的位置却有颜色。论文解释，部分焊盘落在电镜视野边缘，算法缺少计算高度所需的邻近区域，这些点就没画出来。若把每个白格都算作焊盘脱落，会凭空多报一批缺陷。

在这块测试图形上，紧邻空白带的焊盘偏低。想起图 2 里那片密集布线区了吗？一颗焊盘周围还排了多少铜，会影响抛光后的轮廓。imec 在前面的 400 nm 研究里加入了辅助焊盘，配合 CMP 调整铜面高度。现在就能理解，为什么一块没有信号要接的地方，也值得放几块铜。

### 8.3 回到研磨头，哪一种起伏能靠分区加压来补

把视野从一颗芯片拉到整片晶圆。同一项研究在两片晶圆上各选了 55 个芯片位置。每个位置用 SEM 量 64 颗焊盘，取平均值，再和 AFM 量到的一组焊盘比较。两种方法采到的焊盘并非颗颗对应，适合拿来对照整片的起伏趋势。

<figure><a href="/images/cmp-planarization/imec-wafer.png" style="display:block;max-width:1434px;margin-inline:auto"><img src="/images/cmp-planarization/imec-wafer.png" width="1434" height="813" alt="两片晶圆的铜面高度分布，上排为 SEM 测量，下排为 AFM 测量，左片近似同心环，右片左右不对称" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 15</strong>　每一列是一片晶圆。先在同一列里上下比较，再看两列的形状。左列色标从 −3.8 到 −2.2 nm，右列从 −2.2 到 −0.8 nm。跨列读数要换标尺。<span class="source-credit" style="display:block;margin-top:.35em;font-size:.93em"><a href="https://imec-publications.be/server/api/core/bitstreams/dd965c53-a407-4901-a6b2-d0b5f3115f27/content#page=8">H. Kasai 等，SPIE 2024 · imec 论文库，第 8 页原图 4.4</a></span></figcaption></figure>

左边这片的高度变化大致围着圆心分布。假如把图 4 的外圈气腔往下压一点，整圈都会受影响，恰好可以针对这样的径向差异做试验。右边这片有明显的左右差异。沿同一条直径，在离圆心一样远的两头各取一点，左边和右边的铜面高度不同，可它们背后用的是同一个环形气腔。怎么给这只气腔设一个压力，让左边多磨一点、右边却少磨一点？

单靠这只气腔做不到。这也是为什么第七章排查残铜时，要先保留带坐标的整张图。如果一开始就把同一半径上的点全部平均，右边这片最值得查的差异反而会被抹掉。图 15 记录的是出片后的高度。要把原因归到研磨头，还要找回进片数据，在相同图形上对照。

### 8.4 出了研磨头，铜面高度还会变吗

把晶圆磨好、洗净，再切成一颗颗芯片，挑出其中一颗贴到另一片晶圆上。这条路线叫芯片对晶圆键合（D2W）。从研磨结束到两面贴合，中间多了切割、拾取和搬运。刚洗干净的表面，还得经得住这几步。

[imec 在 2024 年公布的 D2W 试验](https://www.imec-int.com/en/press/imec-demonstrates-die-wafer-hybrid-bonding-cu-interconnect-pad-pitch-2mm)把铜焊盘间距做到 2 μm，要求铜面相对周围碳氮化硅（SiCN）的凹入量小于 2.5 nm。为了减少切割时带来的颗粒和表面损伤，团队采用了等离子体切割。这两个数字一个管水平方向，一个管垂直方向。

<figure><a href="/images/cmp-planarization/imec-d2w-sem.jpg" style="display:block;max-width:1069px;margin-inline:auto"><img src="/images/cmp-planarization/imec-d2w-sem.jpg" width="1069" height="753" alt="芯片对晶圆混合键合的扫描电镜截面，黄色虚线横跨两个相邻铜焊盘的中心" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 16</strong>　黄色标线跨过一个焊盘间距。右下角的标尺也是 2 μm。单看这张截面，无法检验键合前小于 2.5 nm 的凹入量。<span class="source-credit" style="display:block;margin-top:.35em;font-size:.93em"><a href="https://www.imec-int.com/en/press/imec-demonstrates-die-wafer-hybrid-bonding-cu-interconnect-pad-pitch-2mm">imec · ECTC 2024 芯片对晶圆键合，原图 1</a></span></figcaption></figure>

还有一步容易漏掉。第 5.4 节讲清洗，重点是把磨粒带走。到了混合键合，清洗液带走多少铜也得算进去。[imec 在 2025 年发表的清洗研究](https://imec-publications.be/entities/publication/0b96d117-5886-47f1-ad1e-53583b5500d2)比较了不同清洗方式，分别考察表面颗粒能否去掉、铜面是否又退下去一些。

假如清洗后发现铜面偏低，我会先拿同一批、同一版图的试片，保持研磨条件不变，只改清洗条件。若颗粒数都合格，铜的凹入量却跟着清洗条件走，这时把研磨时间缩短几秒，反而可能把场区残铜的问题带回来。

### 8.5 间距缩到 200 nm，怎样读懂三张验收图

2026 年 5 月，[imec 和 EV Group 公布了 200 nm 间距的晶圆对晶圆键合结果](https://www.imec-int.com/en/press/imec-and-ev-group-demonstrate-wafer-wafer-hybrid-bonding-200nm-interconnect-pitch-and-record)。这次是整片对整片，两片晶圆在键合前各做好了四层可布线的互连。把它和上一节那颗切下来的芯片分开看。两项试验采用不同的装配方式，各有各的对准条件。

**先看接在了哪里。** 图 17 是一条串联测试链的透射电镜（TEM）截面。上、下焊盘做成相同大小，按六角网格排列，设计铜面积占比为 25%。找到两个 Pad 字样，就找到了研磨阶段分别朝下压在垫上的那两个表面。

<figure><a href="/images/cmp-planarization/imec-w2w-tem.jpg" style="display:block;max-width:771px;margin-inline:auto"><img src="/images/cmp-planarization/imec-w2w-tem.jpg" width="771" height="484" alt="200 纳米间距的六角网格铜焊盘串联测试链透射电镜截面，上下焊盘在图中央相接" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 17</strong>　从上片金属线 M1 沿通孔 Via 走到焊盘，再越过界面走向下片。图里只切到了整条测试链的一小段。<span class="source-credit" style="display:block;margin-top:.35em;font-size:.93em"><a href="https://www.imec-int.com/en/press/imec-and-ev-group-demonstrate-wafer-wafer-hybrid-bonding-200nm-interconnect-pitch-and-record">© imec/IEEE · ECTC 2026 晶圆键合，原图 2</a></span></figcaption></figure>

**再看整片对得有多准。** 上下焊盘的中心在水平方向错开多少，叫套刻偏差。图 18 的横轴是偏差矢量的长度，纵轴是累计百分比。拿一把尺沿纵轴 50% 的位置横着放，先碰到带空心圆的曲线，大约在 15 nm，再碰到黑实线，大约在 35 nm。两处读数都是从图上估读的中位数。

<figure><a href="/images/cmp-planarization/imec-overlay.jpg" style="display:block;max-width:464px;margin-inline:auto"><img src="/images/cmp-planarization/imec-overlay.jpg" width="464" height="455" alt="键合前进行焊盘光刻校正和没有校正时的套刻偏差累计分布" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 18</strong>　空心圆代表键合前做过焊盘光刻校正。选定相同的累计百分比，交点越靠左，对应的偏差越小。<span class="source-credit" style="display:block;margin-top:.35em;font-size:.93em"><a href="https://www.imec-int.com/en/press/imec-and-ev-group-demonstrate-wafer-wafer-hybrid-bonding-200nm-interconnect-pitch-and-record">© imec/IEEE · ECTC 2026 晶圆键合，原图 3</a></span></figcaption></figure>

为什么晶圆还没贴上，就要先改焊盘的位置？[imec 对键合变形的研究](https://www.imec-int.com/en/articles/path-high-density-front-and-backside-wafer-connectivity)给出了一种做法。先量出贴合后哪些位置会系统性地偏移，再在光刻时预先挪动焊盘，抵消其中可重复的部分。在这次 300 mm 测试晶圆上，团队报告所有受测芯片位置的键合后套刻偏差都小于 40 nm。这里量的是左右错开多少。第 8.2 节的高度图回答的是上下差多少。

**最后通电。** 把许多跨过界面的连接串成一条链，电流就要一遍遍从上片走到下片，再回到上片。若链中有一处断路，旁边几十处截面看起来再漂亮，这条链也通不了。

<figure><a href="/images/cmp-planarization/imec-resistance.jpg" style="display:block;max-width:527px;margin-inline:auto"><img src="/images/cmp-planarization/imec-resistance.jpg" width="527" height="393" alt="在设计铜密度为百分之二十五、上下焊盘等大的条件下，四种间距对应的每链节电阻累计分布" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">图 19</strong>　沿横轴读每个链节的电阻，单位是欧姆。绿色对应 400 nm，棕色对应 200 nm。曲线颜色在右下角的图例里。<span class="source-credit" style="display:block;margin-top:.35em;font-size:.93em"><a href="https://www.imec-int.com/en/press/imec-and-ev-group-demonstrate-wafer-wafer-hybrid-bonding-200nm-interconnect-pitch-and-record">© imec/IEEE · ECTC 2026 晶圆键合，原图 4</a></span></figcaption></figure>

再沿 50% 这条线读一次。绿色曲线约为 5.5 Ω，棕色曲线约为 11 Ω。这里的横轴写着 Resistance/link，给的是每个链节的电阻。要单独求出铜与铜接合面贡献了多少，还得知道链节里金属线、通孔等部分的电阻。只凭这张图，也算不出研磨时多去掉了几纳米铜。

### 8.6 下一张测试片上该放什么

如果让我画下一张测试版图，我会把相同大小的铜焊盘排成疏密不同的几组，每组再做一份带辅助焊盘的版本。除了中心和外圈，还会在同一个圆环上选几个不同方向的位置，免得漏掉图 15 右边的情况。

键合前，在两片晶圆的对应位置分别量铜面高度、介质粗糙度和颗粒。键合后，把界面空洞、套刻偏差和测试链电阻标回同一组坐标。假如辅助焊盘缩小了凹入量的差异，断路却依然集中在套刻偏差大的区域，下一轮就该查对准。要是对得很准，断路仍集中在两边凹入量相加最大的那一组，就值得回到研磨和清洗两道工序，分别量一遍。

现在可以把开头那条虚线画回去了。做铜互连，磨到两根相邻的线彼此断开，还要给槽里的铜留够厚度。做混合键合，要让相对的两块铜最后接得上，又得先给周围的介质留出贴合的机会。研磨头抬起来的那一刻，下一道工序需要怎样的表面，决定了这条线该画在哪里。

---

设备结构与清洗流程参考爱蛙科技整理的《半导体 | 平坦化设备》（2024 年 10 月 15 日）。图 1 至图 11 为本文绘制，其中设备图参考课件第 2 至 12 页。第 3.3 节的选择比、图 7 和图 11 的残铜数据，以及文中的产能算例均为教学假设。图 12 至图 19 引自 imec 官网及其论文库，原图编号和出处见各图下方。
