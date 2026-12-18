---
title: "Repairing Timing Slack"
description: "A hold check passed on PPE-1 V9.2. Why did OpenROAD add a second delay cell? I traced the route across two metal layers and replayed the repair with 100 ps and 120 ps targets."
date: 2026-12-18
category: Physical Design
draft: false
---

I opened OpenROAD to find a delay cell called `hold15684`. It had already taken one short path from **−118.958 ps to +117.463 ps** of hold slack. When I zoomed in on the final layout, I found a second copy of the same cell right beside it. Its name was `hold19641`.

If the first repair passed, what was the second cell fixing?

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/path-view.png" style="display:block"><img src="/images/repairing-timing-slack/path-view.png" alt="OpenROAD Inspector showing the type, location and dimensions of hold15684 in the routed layout" width="1184" height="646" loading="eager" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 1　I selected hold15684 on the right. Its neighbor on the left came later. Select any figure to enlarge it.</figcaption></figure>

I followed the same pair of flip-flops from clock tree synthesis through global routing to extracted timing. The most useful number was **+107.869 ps**, just before the second repair. That left the path **12.131 ps short** of the target for that pass.

## What one line of RTL asks the hardware to do

[PPE-1 V9.2](https://github.com/HaibaraAIsuki/ttihp-verilog-template/tree/3c671b47cf485643a6b260785a54736c1c2e926e) is my programmable protocol engine for Tiny Tapeout IHP. I used the LibreLane Classic flow with a 50 MHz clock, or 20 ns per cycle. Here is the active branch of the clocked block in the [input filter](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/ppe_sample_filter.v#L12-L29).

```verilog
old1 <= sampled;
old2 <= old1;
old3 <= old2;
held <= qualified;
```

Start with `old2 <= old1`. On a rising edge, `old1` captures a new input. On that same edge, `old2` needs the value that `old1` held **just before the edge**. I isolated bit zero of the four-bit filter to see what Yosys made of it.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/v92-registers.png" style="display:block"><img src="/images/repairing-timing-slack/v92-registers.png" alt="Yosys schematic of bit zero, with the Q pin of old1 driving the D pin of old2" width="1406" height="434" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 2　Follow the lower row from left to right. D receives data, Q holds the stored bit, and the blue lines carry the clock. The upper register stores the filter result.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/pulse.png" style="display:block"><img src="/images/repairing-timing-slack/pulse.png" alt="Input falls at 40 ns, old1 holds a one until 50 ns and old2 captures it at that edge" width="1560" height="614" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 3　A test pulse in zero-delay simulation. In the shaded interval, the input has gone low while old1 still holds a one.</figcaption></figure>

At B, 50 ns into the simulation, `old2` must capture a one just as `old1` prepares to switch to zero. In silicon, the clock reaches the two registers at slightly different times. The new zero also takes time to travel between them. Two checks tell us whether the receiver can capture the one reliably.

- **Setup** asks whether the value to be sampled arrives early enough. Subtract the latest data arrival from the required arrival time.
- **Hold** asks whether the following value could overwrite it too soon. Subtract the earliest permitted arrival from the earliest data arrival.

The waveform tells me which bit to expect. Static timing analysis (STA) tells me how many picoseconds I have to spare.

## The first repair recovered a 119 ps deficit

For lane zero of `engine[1]`, the launch register was `_56079_` and the capture register was `_56075_`. I used these two instance names for every comparison. Taking the worst path from each report could have switched the experiment to a different pair of registers halfway through.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-37.png" style="display:block"><img src="/images/repairing-timing-slack/placed-37.png" alt="Post-CTS placement with green old1, a purple logic gate and red old2, before any delay cells were inserted" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 4　Placement after clock tree synthesis. The cell outlines are visible. Detailed routing comes later.</figcaption></figure>

At the fast corner, the new data arrived at 0.594892 ns. The receiver needed it to arrive no earlier than 0.713850 ns. Relative to the same clock reference, that gives **−0.118958 ns**, or −118.958 ps. A longer clock period would do little here. This hold check concerns the same rising edge at both registers. Moving the next edge later leaves that relationship intact.

OpenROAD inserted a dedicated delay cell, `sg13cmos5l_dlygate4sd3_1`, in the data path. It passes the same logic value along a little later.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-39.png" style="display:block"><img src="/images/repairing-timing-slack/placed-39.png" alt="The same area after the first repair, showing hold15684 in cyan and a logic gate shifted to the left" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 5　The first repair. The cyan delay cell now occupies the site beside the logic gate.</figcaption></figure>

The new arrival time was 0.831592 ns and the required time was 0.714129 ns. The difference was **+117.463 ps**. That cleared the 100 ps target for this pass.

## Why a passing path got a second cell

Two settings in the [project configuration](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/config.json#L2-L8) apply at different points in the flow. Both use nanoseconds.

```json
{
  "PL_RESIZER_HOLD_SLACK_MARGIN": 0.1,
  "GRT_RESIZER_HOLD_SLACK_MARGIN": 0.12
}
```

The first repair used placement estimates and a 100 ps target. After global routing, the tool could estimate resistance and capacitance from planned routes. This pass also aimed for 120 ps. I needed to account for both changes.

**The two sides of the timing check moved by different amounts.** Data arrival went from 0.831592 to 0.879072 ns, a shift of 47.480 ps. The required time went from 0.714129 to 0.771203 ns, a shift of 57.074 ps. That extra 9.594 ps on the requirement side explains exactly how much slack the path lost.

**The optimizer had a higher target.** The report showed `MET` at +107.869 ps. Against the new target, the calculation was 107.869 − 120 = **−12.131 ps**. The path still qualified for repair.

This is the repair command recorded at step 46. The time unit in this run was the nanosecond, equal to 1,000 ps.

```tcl
repair_timing -verbose -hold -setup_margin 0.25 \
    -hold_margin 0.12 -max_buffer_percent 50.0
```

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/slack-en.svg" style="display:block"><img src="/images/repairing-timing-slack/slack-en.svg" alt="Fast-corner hold slack at five stages, with positive slack below the 120 ps target before the second repair" width="760" height="388" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 6　The amber bar crosses zero and stops short of the 120 ps tick. All five rows refer to the same pair of registers.</figcaption></figure>

A second branch shared part of the net. Could it have prompted the repair? I replayed step 46 from the same input database. The original settings reproduced every printed iteration of the archived hold repair. For the control I changed only the hold target.

- **100 ps target.** The path kept one delay cell and stayed at +107.869 ps.
- **120 ps target.** OpenROAD inserted `hold19641` ahead of `hold15684`. An immediate recheck gave +348.651 ps.

The other path, from `old1` to `held`, already had +386.732 ps before the second repair. The control ended after repair, so it leaves open whether a one-cell alternative would have passed detailed routing.

Why gain about 241 ps when the deficit was only 12 ps? The library offers discrete cells. Inserting one also changes the load on the previous driver and the transition time at the next input. The tool can choose a cell and a location. Those choices give it limited control over the exact number of picoseconds added.

## Following the metal in OpenROAD

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/all.png" style="display:block"><img src="/images/repairing-timing-slack/all.png" alt="A dense OpenROAD layout with neighboring routes and power stripes visible" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 7　With all the neighboring nets visible I found it hard to follow even this short connection.</figcaption></figure>

I checked the instance and pin names in the Inspector, then isolated the four nets along the path. Start at the green register in the lower left.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/route.png" style="display:block"><img src="/images/repairing-timing-slack/route.png" alt="The path leaves old1, crosses the yellow and cyan delay cells, then doubles back through the purple gate to old2" width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 8　The signal reaches the later insertion first. The branch in the lower right feeds a separate logic gate.</figcaption></figure>

The connection between the two delay cells, `net19640`, uses just 0.96 µm of Metal2. The second cell drives `net15683`. Vias take the signal up to Metal3, where it runs 8.64 µm back to the left to reach `_37114_`, a NOR gate with one inverted input. Its output, `_00859_`, continues up the page on Metal2 to `old2.D`.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/detail.png" style="display:block"><img src="/images/repairing-timing-slack/detail.png" alt="Close-up of the A and X pins, the short Metal2 connection and the Metal3 return route" width="1280" height="612" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 9　A is the input and X the output. The long wire passing over both cells and the short link between them are on different layers.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal2.png" style="display:block"><img src="/images/repairing-timing-slack/metal2.png" alt="Metal2 alone shows the short horizontal connection between the two delay cells" width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 10　Metal2 alone. Look for the short horizontal segment in the center.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal3.png" style="display:block"><img src="/images/repairing-timing-slack/metal3.png" alt="Metal3 alone shows a long return route and the branch to the right" width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 11　Metal3 alone. At the left end, vias connect the long track down to the gate. Overlapping tracks on different layers need a via to connect.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/cell-layers.png" style="display:block"><img src="/images/repairing-timing-slack/cell-layers.png" alt="Delay cell extracted from GDS with active, gate polysilicon, contacts and first metal visible" width="680" height="644" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 12　A look inside the delay cell in KLayout. Its placement footprint in OpenROAD is 4.32 × 3.78 µm. Only four layers are visible here.</figcaption></figure>

## Reading the final timing report

After detailed routing I reran OpenSTA with the extracted SPEF parasitics, gate netlist and timing constraints. These are selected rows from the [full fast-corner hold report](/images/repairing-timing-slack/hold-fast.txt). All values are in ns.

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

For the delay contributed by a cell, read the `Delay` column. The `Time` column accumulates everything up to that pin. The two cells contributed 483.171 ps in total. Subtracting the required time from the arrival time gives **+325.496 ps** of hold slack.

There was a cost. Slow-corner setup slack was +18.402075 ns before the second repair and +17.798779 ns immediately after it, a loss of about 603 ps. The [final slow-corner setup report](/images/repairing-timing-slack/setup-slow.txt) shows +17.796852 ns. This particular path had plenty of setup slack to spend.

Across the whole chip, the worst hold slack was **+104.905 ps** and the worst setup slack was **+0.963682 ns**. Both came from other paths. The global-routing pass aimed for 120 ps to leave room for later changes. The final timing check requires nonnegative worst slack at every checked corner. That explains how 104.905 ps passed.

## How I would debug the next path

1. **Identify the check.** Verify the clock period, clock propagation, I/O constraints, corner and endpoints. Record both arrival and required times. Looking only at slack can hide a shift in the clock path.
2. **For negative setup slack, find the source of delay.** Deep logic may need simplification or another pipeline stage. Account for the extra cycle in the protocol. On a long or heavily loaded net, try a stronger driver, gate cloning or a buffer to split loads. Measure the end-to-end delay after each change.
3. **For negative hold slack, inspect the shortest path.** Check clock skew and constraints before adding delay. If a sibling path is short on setup slack, see whether you can delay only the affected branch. A cell on the shared segment affects every downstream load.
4. **Recheck both directions.** The [OpenROAD timing repair guide](https://openroad.readthedocs.io/en/latest/main/openroad/rsz/README.html#repair-timing) describes the repair order and margins. Keep a baseline and vary one setting at a time. Once routing is complete, extract parasitics again and check all corners, area and routing cost.

To inspect this path with OpenROAD or OpenSTA, load the matching netlist, libraries, constraints and SPEF. The instance numbers belong to this build. For a new build, look them up from the signal names first.

```tcl
foreach kind {min max} {
    report_checks -from [get_pins _56079_/CLK] \
        -to [get_pins _56075_/D] -path_delay $kind \
        -format full_clock_expanded -digits 6
}
```

[Download all 36 path measurements (CSV)](/images/repairing-timing-slack/path.csv). Stages `38` and `40` bracket the first repair. The second pass is labeled `before` and `immediate`, with `control-after` for the 100 ps experiment. The `final` rows use extracted parasitics. Each stage includes minimum and maximum delay checks at three corners.

These results come from a local replay of [PPE-1 V9.2](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/3c671b47cf485643a6b260785a54736c1c2e926e), including the earlier placement checkpoints reused for this revision. The waveform is a module simulation. The margins are static timing estimates. Measurements on fabricated silicon remain a separate step.
