---
title: "Repairing Timing Slack"
description: "A hold violation of −0.119 ns on PPE-1 V9.2 sent me from a single bit in a waveform to eight transistors in a delay cell. Then I found a second cell in the layout."
date: 2026-12-18
category: Physical Design
tags: [OpenROAD]
draft: false
---

After clock tree synthesis on PPE-1 V9.2, the path from `old1` to `old2` had **−0.119 ns of hold slack**.

I copied out the lines that bothered me. I understood `VIOLATED`. What I couldn't explain was how the design could be short by 0.119 ns when every bit in my simulation was where I expected it to be.

```text
Startpoint: _56079_
Endpoint:   _56075_
Path Type:  min

 0.594892   data arrival time
 0.713850   data required time
-0.118958   slack (VIOLATED)
```

I asked an AI assistant whether adding a buffer would fix it. By the time we found the wire in OpenROAD, I had a second question. The report already said `MET` after the first cell went in. Why were there two in the finished layout?

OpenROAD had inserted both automatically. The assistant and I went back through the saved checkpoints, ran timing checks on either side of each repair and repeated one of the repairs with a single setting changed. To see what we were trying to save, stop the waveform at **50 ns**.

## Why should old2 remember a 1 that disappeared 10 ns ago?

My [input filter](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/ppe_sample_filter.v#L12-L29) sits just downstream of the input synchronizer. With filtering enabled, four consecutive highs qualify as high and four consecutive lows qualify as low. If the samples disagree, the previous decision stands. That explains why the filter needs three samples of history alongside the current value of `sampled`.

Here are the four lines that run on a rising clock edge with reset deasserted.

```verilog
old1 <= sampled;
old2 <= old1;
old3 <= old2;
held <= qualified;
```

`held` stores the filter's decision. We can leave it alone for now. I fed a single pulse into bit 0 to see where the 1 went.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/pulse.png" style="display:block"><img src="/images/repairing-timing-slack/pulse.png" alt="A pulse from 20 to 40 ns appears in old1, old2 and old3 at 30, 50 and 70 ns respectively." width="1560" height="614" loading="eager" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 1　Cover everything to the right of B. In the yellow interval the input is already low, but old1 is still high. Click any figure to enlarge it.</figcaption></figure>

At A, 30 ns, `old1` samples a 1. The input falls at 40 ns. Read `old1` at 45 ns and you'll still find a 1 there. We haven't had another rising edge yet.

Now uncover B. If I read the code as a sequence of assignments, the first line puts 0 in `old1` and the second reads it straight back. How did we get that high pulse on `old2` between B and C?

The little `<=` sign matters. These are nonblocking assignments. When the block runs, the right-hand sides are evaluated before the register updates take effect. The first line reads `sampled = 0`. The second still reads `old1 = 1`.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/edge.svg" style="display:block"><img src="/images/repairing-timing-slack/edge.svg" alt="Just before B, old1 has D=0 and Q=1, while old2 has D=1 and Q=0. After the update old1 holds 0 and old2 holds 1." width="760" height="328" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 2　Follow the green 1 from D on the upper right to Q on the lower right. These are the settled RTL states just before and after B, with reset logic omitted.</figcaption></figure>

One bit of each register is a D flip-flop. D is the value on offer. Q is the value the flip-flop remembers. Q updates after the edge, then keeps its value even if D changes again. Just after B, `old2.D` can already be 0 while `old2.Q` must stay at 1 all the way to C at 70 ns.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/v92-registers.png" style="display:block"><img src="/images/repairing-timing-slack/v92-registers.png" alt="Yosys schematic of the sample registers on the bottom row and the filter state above them." width="1406" height="434" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 3　Follow Q on the bottom row to D on the next flip-flop. The blue wire supplies a common clock. We used this connection to find the same pair in the placed design.</figcaption></figure>

Nothing in the silicon waits for every right-hand side to be read. Inside a flip-flop, the clock controls a path for data to enter, and feedback sustains the stored voltage. Switches take time to change state. Internal voltages take time to settle. **Could the new 0 get in while the flip-flop was still trying to capture the 1?**

## How can the 0 arrive after the clock and still be 119 ps early?

At B, the 1 has to arrive early enough for `old2` to capture it. That's the setup check. The following 0 has to stay away long enough for the capture to finish. That's the hold check. A transition too close to sampling can leave the flip-flop with the wrong value or take it longer to settle. Negative slack means the timing model can't guarantee correct capture under those conditions. It doesn't predict a particular failed cycle.

My clock runs at 50 MHz, or 20 ns per cycle. The 1 launches at A and gets a cycle to reach B. The 0 launches at B, **the very edge that captures the 1**. Moving C out to 90 ns would do nothing to separate those two events at B.

In the [full post-CTS report](/images/repairing-timing-slack/hold-before.txt) we found `_56079_` and `_56075_`, the instances for `old1` and `old2` in lane 0 of `engine[1]`. We kept asking for this pair by name. Asking for the worst path after each repair could easily have sent us to a different register.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-37.png" style="display:block"><img src="/images/repairing-timing-slack/placed-37.png" alt="The green launch flop, purple logic gate and red capture flop before repair." width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 4　Green launches and red captures. The small purple gate implements synchronous reset and passes the data through during normal operation. Wire delays are still estimates here.</figcaption></figure>

The report says `min`. We're looking for the earliest possible arrival of the new data. This is the fast process corner at 1.32 V and −40 °C. Let's put zero at the rising edge at the clock source and zoom in on the next few hundred picoseconds. There are 1,000 ps in a nanosecond.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/race-en.svg" style="display:block"><img src="/images/repairing-timing-slack/race-en.svg" alt="Launch clock at 442.230 ps, capture clock at 510.311 ps, falling data at 594.892 ps and hold boundary at 713.850 ps." width="760" height="320" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 5　The two blue dots mark the same clock edge at two different pins. Red marks the new data. Green marks the earliest permissible transition. Times are relative to the clock source in the timing report.</figcaption></figure>

**Follow the data first.** Wires and buffers distribute the clock across the design in a branching tree. By the time the edge reaches `old1.CLK`, 442.230 ps have elapsed. The flip-flop takes another 110.490 ps to bring Q low. That's its clock-to-Q delay. After the purple gate and a little wire, `old2.D` falls at **594.892 ps**.

**Now follow the capture clock.** The very same edge reaches `old2.CLK` at 510.311 ps, a full 68.081 ps later than at the launch flop. This difference is clock skew for the pair in this check. The launch flop has a head start. The 152.662 ps from the launch clock to the new data leaves just **594.892 − 510.311 = 84.581 ps** after the capture clock.

Here's where I got stuck. I still had 84.581 ps. How could I be in the red? I had stopped reading three lines too soon, at the arrival of the capture clock. The timing tool kept going.

```text
 510.311 ps    old2.CLK
+250.000 ps    clock uncertainty
 −25.579 ps    clock reconvergence pessimism
 −20.883 ps    library hold time
───────────
 713.850 ps    data required time
```

- **The project reserves 250 ps.** The timing constraints include `set_clock_uncertainty 0.2500 clk`. This budgets for uncertainty in edge timing. We didn't measure 250 ps of jitter.
- **The two clock paths share part of the tree.** For a conservative hold check the tool considers an early launch and a late capture. Look back up the report and you'll see the same buffers in both paths. A single edge can't take both the fastest and the slowest trip through that shared trunk. The tool removes 25.579 ps of excess pessimism here.
- **The library hold time itself is −20.883 ps.** The library times D and CLK at reference voltage crossings on the pins. Each signal still has a different journey to the internal sampling point. Referred back to the pins, the boundary can fall before the clock reference crossing. A negative library hold time is perfectly possible.

The total comes to about 713.850 ps, allowing for rounding on individual lines. What I had to compare against my 84.581 ps was **713.850 − 510.311 = 203.539 ps**. There was the missing time.

**Hold slack = earliest data arrival − earliest allowed transition = 594.892 − 713.850 = −118.958 ps.**

I wanted to protect the 1 at B without making the protocol engine wait an extra cycle. What could I put in the path of the 0 to slow it down a little?

## How does a buffer buy time if its output equals its input?

A 0 on a wire is a low voltage. To bring a high wire low, we have to remove stored charge. An insulator separates that wire from nearby conductors. The gate of the next transistor also takes charge to drive. Even when the schematic shows no capacitor, these structures store charge.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/inverter.svg" style="display:block"><img src="/images/repairing-timing-slack/inverter.svg" alt="CMOS inverter charging through the PMOS on the left and discharging through the NMOS on the right." width="760" height="346" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 6　Look at the right side. A goes high, the lower NMOS turns on and charge leaves Y through it toward VSS. C represents the combined load of the wire, devices and next input.</figcaption></figure>

The pair of transistors makes an inverter. When the input is low, the upper PMOS turns on and the supply, VDD, charges the output high. When the input is high, the lower NMOS turns on and discharges the output toward VSS. A 0 becomes a 1 and a 1 becomes a 0.

How long does that take? Changing the voltage on a capacitance C by ΔV takes charge `ΔQ = C × ΔV`. A transistor can supply only so much current. Using an average current I gives a rough time of `Δt ≈ C × ΔV / I`. Give the same transistor a bigger load and it takes longer to move the voltage. The next gate has to wait for its input to swing far enough to switch.

Now wire two inverters in series. When the input falls from 1 to 0, the middle node first has to charge up. The second stage can then discharge the output. The two inversions cancel. The time spent charging and discharging adds up.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/buffer-cmos.svg" style="display:block"><img src="/images/repairing-timing-slack/buffer-cmos.svg" alt="Two complementary transistor pairs in the IHP buf_1 buffer. With A at 1, net1 is 0 and X is 1." width="760" height="353" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 7　An ordinary buffer. Green marks the two devices conducting once A has settled at 1. The other two take over when A settles at 0.</figcaption></figure>

I expected to find four transistors like these in the layout. Then I clicked on the cell in the OpenROAD Inspector. Its name was `sg13cmos5l_dlygate4sd3_1`. I opened the IHP transistor netlists for the [ordinary buffer](https://github.com/IHP-GmbH/IHP-Open-PDK/blob/e73adb4045731ddec21634146d536380057f6a26/ihp-sg13cmos5l/libs.ref/sg13cmos5l_stdcell/spice/sg13cmos5l_stdcell.spice#L194-L199) and [this delay cell](https://github.com/IHP-GmbH/IHP-Open-PDK/blob/e73adb4045731ddec21634146d536380057f6a26/ihp-sg13cmos5l/libs.ref/sg13cmos5l_stdcell/spice/sg13cmos5l_stdcell.spice#L520-L529) side by side. The delay cell had eight transistor entries.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/delay-cmos.svg" style="display:block"><img src="/images/repairing-timing-slack/delay-cmos.svg" alt="Four complementary pairs in the delay cell drive net1, net2, net3 and X in succession." width="760" height="353" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 8　Each column is an inverter. Starting from the values shown, let A fall. Then net1 rises, net2 falls, net3 rises and finally X falls.</figcaption></figure>

One detail in the netlist was easy to check. The first and last stages have gate lengths of 130 nm. The middle two are both 500 nm. I asked the assistant to pull the cell out of the final GDS so I could see what those numbers looked like.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/cell-layers.png" style="display:block"><img src="/images/repairing-timing-slack/cell-layers.png" alt="KLayout view of active regions, polysilicon, contacts and Metal1 in the delay cell." width="680" height="644" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 9　OpenROAD gives the cell a 4.32 × 3.78 µm footprint. In KLayout the little squares and twisting metal paths make it hard to count devices. Hide contacts and metal for a moment.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/channels.svg" style="display:block"><img src="/images/repairing-timing-slack/channels.svg" alt="Eight channel regions where polysilicon crosses active in the final GDS. The middle columns measure 500 nm across." width="760" height="660" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 10　Redrawn from the GDS polygons. Green is active, yellow is polysilicon and red marks their intersections. Four above and four below match P0 through P3 and N0 through N3 in the schematic.</figcaption></figure>

Look at the second red column. Current flows horizontally between source and drain here. The **horizontal distance of 500 nm is the gate length L**. The vertical dimension is the channel width W. Other things being equal, a longer channel generally reduces drive and changes gate capacitance. Together with the extra stages, this gives the cell a way to add delay in a small space.

A ruler won't tell us how many picoseconds we bought. We also need to know how quickly the input voltage changes and how much load the cell drives. Timing analysis uses delay tables characterized for those conditions, together with the resistance and capacitance of the interconnect.

## If one cell fixed the violation, why did OpenROAD add a second?

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-39.png" style="display:block"><img src="/images/repairing-timing-slack/placed-39.png" alt="A cyan hold15684 occupies space beside the shifted purple gate after the first repair." width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 11　Compare this with Fig. 4. The purple gate has moved over to make room for hold15684.</figcaption></figure>

In the [first post-repair report](/images/repairing-timing-slack/hold-after.txt), the increment on the `hold15684/X` line is 241.939 ps. The new data arrives at 831.592 ps and the requirement moves to 714.129 ps. The difference is **+117.463 ps**. It passed.

I asked the assistant to find that cell in the final layout. Right up against its left edge sat another copy, `hold19641`.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/path-view.png" style="display:block"><img src="/images/repairing-timing-slack/path-view.png" alt="The OpenROAD Inspector selects hold15684 on the right with hold19641 immediately to its left." width="1184" height="646" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 12　The one on the right went in first. The one on the left came later, yet the signal reaches it first.</figcaption></figure>

Had routing pushed us back below zero? We pulled up the record just before the repair in step 46 and checked the same pair of flip-flops.

```text
After first fix     831.592 − 714.129 = +117.463 ps
After global route  879.072 − 771.203 = +107.869 ps
```

Global routing sketches out where wires will go, giving the tool better estimates of length and load. Data arrived 47.480 ps later. The requirement moved out by 57.074 ps. We lost 9.594 ps of slack and **still passed**.

Then I found two very similar names next to each other in the [project configuration](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/config.json#L2-L8).

```json
{
  "PL_RESIZER_HOLD_SLACK_MARGIN": 0.10,
  "GRT_RESIZER_HOLD_SLACK_MARGIN": 0.12
}
```

The placement pass aims to leave 100 ps of slack. The global routing pass aims for 120 ps. Zero is enough for the timing report to say `MET`. Against the second pass's target, the path was **12.131 ps short**.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/slack-en.svg" style="display:block"><img src="/images/repairing-timing-slack/slack-en.svg" alt="Five fast-corner hold checks on the same pair of registers. The third result passes but misses the target." width="760" height="388" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 13　The orange bar in row three extends past zero. It stops just shy of the little mark at 120 ps.</figcaption></figure>

There was still another explanation worth checking. The wire branches. Could the other destination have needed the repair? The branch toward `held` already had +386.732 ps. We replayed the step twice from the same database, changing only [OpenROAD's `-hold_margin`](https://openroad.readthedocs.io/en/latest/main/openroad/rsz/README.html#repair-timing).

**At 0.10 ns**, the tool kept the single cell and +107.869 ps of slack. **Back at 0.12 ns**, it inserted `hold19641` ahead of the original cell. An immediate check gave +348.651 ps.

That accounts for the second cell. A shortfall of just 12 ps bought us about 241 ps because the tool inserts a whole library cell, changing the load on either side as it goes. We stopped the 100 ps control at this point. We don't know whether that single-cell version would have passed after detailed routing.

## With both cells in place, why run timing again?

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/all.png" style="display:block"><img src="/images/repairing-timing-slack/all.png" alt="Overlapping power and signal wires on several layers in OpenROAD." width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 14　This was the view that lost me. Pick a horizontal line in the middle and try to tell which pins it joins.</figcaption></figure>

To find out what each cell actually drives, we need to follow the wires. I hid the unrelated nets. Open the next figure and start at the bottom left.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/route.png" style="display:block"><img src="/images/repairing-timing-slack/route.png" alt="From old1 at bottom left, data runs through two delay cells, doubles back to the purple gate and enters old2 above." width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 15　Green old1.Q → yellow hold19641 → cyan hold15684 → purple gate → red old2.D. The branch at lower right adds load too.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/detail.png" style="display:block"><img src="/images/repairing-timing-slack/detail.png" alt="A and X pins of the two neighboring cells with a long overlapping horizontal route." width="1280" height="612" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 16　Find X on the yellow cell and A on the cyan one. They&#x27;re almost touching. Who owns the long wire across both cells?</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal2.png" style="display:block"><img src="/images/repairing-timing-slack/metal2.png" alt="Metal2 shows a short horizontal connection between the two cells." width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 17　Metal2 alone. The link between cells, net19640, runs just 0.96 µm horizontally. The purple gate&#x27;s output also goes up to old2.D on this layer.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal3.png" style="display:block"><img src="/images/repairing-timing-slack/metal3.png" alt="Metal3 carries the second cell&#x27;s output back toward the gate on the left." width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 18　Switch to Metal3. That long wire is net15683, the second cell&#x27;s output. It travels 8.64 µm to the left to reach pin B_N on the purple gate.</figcaption></figure>

An insulator separates metal layers. Two wires can overlap in a top view and go their separate ways. To change layers, a hole in the insulator gets filled with conducting material. A contact connects active or a gate to the first metal inside the cell. A via connects metal layers.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/via-stack.svg" style="display:block"><img src="/images/repairing-timing-slack/via-stack.svg" alt="The same GDS window on Metal1, Metal2 and Metal3 shows Via1 and Via2 centered at the same location." width="760" height="365" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Fig. 19　Three views near hold15684.X. The yellow squares mark one location and two actual cuts, each 190 nm × 190 nm, centered at (1294.080, 345.660) µm.</figcaption></figure>

Start on Metal1 on the left. Via1 takes us to Metal2 in the middle. At the very same coordinates, Via2 takes us up to Metal3 on the right. Now we can follow that long wire back to the left.

Look back at the branch in the lower right of Fig. 15. The first cell drives just the input of the second. The second drives two inputs. The `Fanout` column of the final report counts receiving pins. Find the two X pins and read across. Sure enough, the entries are 1 and 2.

The wire has resistance and capacitance to nearby conductors. The vias add resistance too. We can finally point to some of the physical structures behind the C on the inverter drawing. After detailed routing, extraction turns the routed geometry into parasitic resistances and capacitances in a SPEF file. We ran static timing analysis again with that file, the gate-level netlist, timing libraries and constraints.

Here are the lines I wanted from the [final fast-corner hold report](/images/repairing-timing-slack/hold-fast.txt), back in nanoseconds.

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

`Delay` is the increment for that step. `Time` is the running total. Two copies of the very same cell took 229.998 ps and 253.173 ps.

Look further left at `Cap`. The first output drives 0.001635 pF and the second drives 0.009668 pF. That's nearly six times the capacitance, yet the delays differ by only 23.175 ps. The long wire loads the final stage. Three other stages have to switch inside each cell, and the input edges differ too. Scaling the entire delay by the external load ratio would scale those three internal stages along with it.

The final **hold slack is +325.496 ps**. There's one last question. After all that effort to slow the 0 down, will it get to `old2` in time for C?

For that I opened the [slow-corner setup report](/images/repairing-timing-slack/setup-slow.txt). We now subtract the latest data arrival from the latest permitted arrival. Setup slack was +18.402075 ns just before the second repair and +17.798779 ns immediately after. We spent about 603 ps. After detailed routing we still had **+17.796852 ns** on this path. Elsewhere in the design the tightest setup slack was only +0.963682 ns and the tightest hold slack was +104.905 ps.

If I find negative setup slack next time, I'll work back up the `Delay` column. A long chain of gates might call for simpler logic or, if the protocol can afford a cycle, another pipeline stage. A small gate driving a long wire and many inputs is a different problem. Sharing the load among buffers can speed up the first gate enough to pay for the added stages. I have to time the whole path to find out. For hold repairs I'd also check every branch. If another destination has little setup slack left, I'd try to delay only the branch that needs it.

Now when I look at that little high pulse between B and C, I can explain what I wanted from those two cells. **At B, give `old2` time to keep the 1. At C, have the 0 we deliberately slowed down waiting for it.**

---

### Rechecking the path

I used the Tiny Tapeout IHP LibreLane Classic implementation of [PPE-1 V9.2](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/3c671b47cf485643a6b260785a54736c1c2e926e), including the earlier placement checkpoints shared by this revision. The waveform is a zero-delay simulation of the filter in isolation. The picosecond values come from static analysis. I don't have silicon measurements yet. Instance numbers can change with a new netlist.

With the appropriate libraries, netlist, constraints and parasitics loaded in OpenROAD or OpenSTA, I use these commands for both checks. `min` checks hold and `max` checks setup. Expanding the clock paths shows where the original 68.081 ps of skew came from.

```tcl
foreach kind {min max} {
    report_checks -from [get_pins _56079_/CLK] \
        -to [get_pins _56075_/D] -path_delay $kind \
        -format full_clock_expanded -digits 6
}
```

[Download all 36 checks as a CSV](/images/repairing-timing-slack/path.csv). Rows `38` and `40` bracket the first repair. `before` and `immediate` bracket the second. `control-after` is the 100 ps control, and `final` uses extracted parasitics after detailed routing. Each set includes both checks at three process corners.
