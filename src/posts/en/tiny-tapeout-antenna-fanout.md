---
title: "Tiny Tapeout: How Antenna Diodes Broke My Fanout Budget Twice"
description: "A six-load net ended up driving 13 loads. The next failure took just one diode. What two layouts taught me about splitting long nets in PPE-1."
date: 2026-12-16
category: Physical Design
tags: [Tiny Tapeout]
draft: false
---

The second failure was the useful one. It took **one diode**.

PPE-1 is my programmable protocol engine for Tiny Tapeout IHP. On the [V9.1 design](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/info.yaml), the controller and four timing engines shared an 8 × 4 tile footprint with six SRAM macros. The RTL tests passed. The physical build stopped at the post-route electrical check.

The trouble was easy to miss in a logic diagram. It showed all the consumers of the signal. It couldn't show the antenna diodes that routing would add later.

## Six loads became thirteen

In the [first local layout](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/docs/V9.md#v91-physical-implementation), a buffer drove six functional loads. Its limit was eight. Antenna repair added seven diodes to that net, bringing the count to thirteen. Five over budget.

[OpenROAD can insert diodes](https://openroad.readthedocs.io/en/latest/main/openroad/grt/README.html#repair-antennas) to repair antenna violations. On this design, those diode inputs counted toward the driver's fanout. Fixing one physical problem had changed the answer to a different check.

The [first change](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/ed1ef0f4b29073bd56eb6c6066ac6cfaab50f55d) looked for buffered signals with six to eight functional loads. Where a vertical gap of at least 250 µm separated two groups of pins, the planner could move the far group behind a new buffer. Each side had to stay at or below five functional loads, counting the new buffer input on the original side.

That left room for later repairs. It also made a bet about what a risky net looked like.

## A full buffer can fail by one

The second local layout exposed a different net. Eight receivers were already using all eight slots. A single diode pushed the count to nine.

A long net can spread out in small steps, with no single large vertical gap. The [second change](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/4368b7817d63886538611e8e51725928394cc00d) added a fallback for a fully loaded buffer. When the first rule didn't apply, the planner checked the sum of the horizontal and vertical spans of the pin locations. At 250 µm or more, it moved the four receivers farthest from the driver by Manhattan distance.

Here is the load count for that split, before any new diodes are inserted.

```text
Before
A ── 8 receivers                8/8

After
A ─┬ 4 receivers                5/8
   └ B input
     B ── 4 receivers           4/8
```

The easy mistake is to write **4 + 4**. A still drives the input of B. The two drivers see **5 and 4**, with space for three and four more loads respectively. Seven spare slots across two nets won't help if all seven diodes land on one branch.

The [planner](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/librelane_plugin_ppe.py#L134-L178) works on the current placement. Its candidate filter requires one recognized buffer driver and at least two distinct vertical coordinates. Even the fallback skips a fully horizontal single-row net. The 250 µm threshold is a project heuristic. It does not predict how many diodes a router will insert.

## What the hosted runs actually checked

The load counts above come from local layout notes. The hosted logs provide a separate check. Both failed jobs stopped at `design__max_fanout_violation__count`. The error alone says the metric was missing or nonzero. It doesn't identify a particular net.

- [7b1e154](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49069161900/job/150938446981) failed the electrical check before the splitting rule existed.
- [ed1ef0f](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49071941183/job/150947308877) logged 11 distinct long-net splits. The same check still failed.
- [4368b78, first run](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49079249895/job/150970269870) and [second run](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49203567980/job/151366480210) each logged 139 distinct splits. Both workflows passed GDS generation, precheck and functional gate-level simulation.

To reproduce the count, save the text log of a single **gds** job as `gds.log`. Count distinct inserted buffer names from the [placement script](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/isolate.tcl#L28-L55).

```sh
grep -Eo 'Split [^ ]+ with longbuf_[0-9]+' gds.log |
  awk '{print $NF}' | sort -u | wc -l
```

Those 139 splits measure how widely the rule applied. They don't tell us that 139 nets would have failed, or that this was the cheapest fix.

## What I'd check on the next layout

I'd start with the loads attached to the routed net, separate the functional inputs from the repair cells, and count every new buffer input. Then I'd reroute and check the result again.

PPE-1 still [requires](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/librelane_plugin_ppe.py#L6-L21) zero residual antenna violations on nets and pins, zero fanout, slew and capacitance violations, and nonnegative setup and hold slack at all three configured corners. Two passing hosted runs give evidence for this revision under those constraints. Board timing and silicon measurements are still open questions.
