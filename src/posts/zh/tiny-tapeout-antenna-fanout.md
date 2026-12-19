---
title: "Tiny Tapeout 上的两次扇出超限，第二次只多了一颗二极管"
description: "一条网原来带 6 个负载，布线后变成了 13 个。第一次修复后，另一条网又从 8 变成了 9。复盘 PPE-1 怎样为天线修复预留扇出余量。"
date: 2026-12-16
category: 物理设计
tags: [Tiny Tapeout]
draft: false
---

第二次失败更有意思。这次，只多了**一颗二极管**。

PPE-1 是我为 Tiny Tapeout IHP 做的可编程协议引擎。[V9.1 版](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/info.yaml)在 8 × 4 个 tile 里放了一个控制器、四个时序引擎和六块 SRAM。RTL 测试通过了，生成版图的流程却停在了布线后的电气检查。

如果只看逻辑图，很容易漏掉这类问题。图上能数出几个模块在用这根信号，却看不到布线时才加上去的天线二极管。

## 从 6 个负载到 13 个

[第一次本地布局](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/docs/V9.md#v91-physical-implementation)里，一个缓冲器驱动 6 个功能负载，扇出上限是 8，看起来还剩两个位置。天线修复在这条网上加了 7 颗二极管，负载数变成 13，超了 5 个。

[OpenROAD 可以通过插入二极管修复天线违规](https://openroad.readthedocs.io/en/latest/main/openroad/grt/README.html#repair-antennas)。在这个设计里，二极管的输入也计入驱动器的扇出。修天线的过程，改变了扇出检查的结果。

[第一版修改](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/ed1ef0f4b29073bd56eb6c6066ac6cfaab50f55d)先看带 6 到 8 个功能负载的缓冲器。如果一条网的引脚沿纵向分成两组，中间至少隔了 250 µm，就尝试加一个缓冲器，让它接手远端那组。拆分后，两边的功能负载都不能超过 5 个。原驱动这一侧还要算上新缓冲器的输入。

这条规则能给后续修复留出一些余量，但它对容易出问题的网有一个假设。

## 分布很长的网，中间未必有大空隙

第二次本地布局，出错的是另一条网。8 个接收端已经用完了 8 个位置。再加一颗二极管，扇出就变成了 9。

如果接收端沿途陆续分布，整条网可以跨得很远，相邻两排引脚之间却都没有足够大的空隙。

[第二版修改](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/4368b7817d63886538611e8e51725928394cc00d)给满载缓冲器加了一个后备条件。第一条规则没有命中时，就把引脚位置的横向跨度和纵向跨度相加。如果达到 250 µm，就按到驱动器的曼哈顿距离排序，让新缓冲器接手最远的 4 个接收端。

先不算后续可能加入的二极管，拆分前后的账是这样的。

```text
拆分前
A ── 8 个接收端                  8/8

拆分后
A ─┬ 4 个接收端                  5/8
   └ B 的输入
     B ── 4 个接收端             4/8
```

这里很容易顺手写成 **4 和 4**。但 A 还得驱动 B 的输入，所以两个驱动器实际带的是 **5 和 4**，分别还剩 3 和 4 个位置。即便总共空出了 7 个位置，如果 7 颗二极管都落在同一支路，照样会超限。

[选点脚本](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/librelane_plugin_ppe.py#L134-L178)还有一个容易忽略的边界。候选网必须能识别出唯一的缓冲器驱动端，引脚至少落在两个不同的纵坐标上。即使是第二条规则，也会跳过所有引脚都在同一行的网。250 µm 是这个项目里用来筛选候选网的经验值，不能靠它预测路由器会插几颗二极管。

## 在 GitHub Actions 上核对了什么

上面的负载数来自本地布局记录。云端日志可以独立核对流程停在哪一步。两次失败都指向 `design__max_fanout_violation__count`。单看报错，只能确定这个指标缺失或非零，不能据此认定云端和本地出错的是同一条网。

- [7b1e154](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49069161900/job/150938446981) 还没有长网拆分规则，电气检查失败。
- [ed1ef0f](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49071941183/job/150947308877) 的日志里已经有 11 条不同的长网被拆分，仍然卡在同一项检查。
- 4368b78 的[第一次运行](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49079249895/job/150970269870)和[第二次运行](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49203567980/job/151366480210)各记录了 139 条不同的拆分。两次工作流都通过了 GDS 生成、预检查和门级功能仿真。

要复核这个数，可以把单次 **gds** 任务的文本日志保存为 `gds.log`，按[插入缓冲器的脚本](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/isolate.tcl#L28-L55)输出的名字去重计数。

```sh
grep -Eo 'Split [^ ]+ with longbuf_[0-9]+' gds.log |
  awk '{print $NF}' | sort -u | wc -l
```

139 是规则作用过的网数。它无法说明原本会有多少条网违规，也不能证明加这么多缓冲器是代价最小的方案。

## 下次我会先数什么

我会直接看布线后的网，把功能输入和修复单元分开数，再把每个新增缓冲器的输入算回原来的驱动器。改完拓扑，再布线，再检查。

PPE-1 的[验收条件](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/librelane_plugin_ppe.py#L6-L21)仍然要求天线违规网和引脚都归零，配置的三个工艺、电压和温度组合（PVT 角）下，扇出、转换时间和电容违规都归零，建立与保持时间的最差裕量都不能为负。两次云端运行能说明这个版本在这些约束下通过了检查。板级时序和回片表现，还需要另外测量。
