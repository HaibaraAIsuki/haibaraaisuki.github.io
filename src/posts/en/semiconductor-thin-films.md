---
title: "How Thin-Film Processes Evolved in Chipmaking"
description: "The oxide under a gate can grow directly on silicon. The oxide between aluminum lines needs a different process. Follow the changes from oxidation furnaces to tungsten plugs, atomic layer deposition and backside contacts in stacked transistors."
date: 2026-12-20
category: Semiconductor manufacturing
tags: [CVD, ALD, CFET]
draft: false
---

A thin film is a layer of material formed on a wafer to a specified thickness and composition. Some films grow by consuming material from the wafer surface itself. In thin-film deposition, we bring in material that sticks to the surface or reacts there to form the film. At the front end of wafer fabrication, an insulating film separates the gate from the channel. In the middle-of-line stage, metal fills the contact holes that connect the transistors to the first wiring level. At the back end, insulating films keep neighboring metal lines apart at each wiring level.

In the early days of silicon-gate transistors, we needed a layer of silicon dioxide under the gate. We could grow it simply by putting a silicon wafer in a furnace at over 900 °C and letting the silicon surface oxidize. Once we had laid down aluminum lines on the chip and needed to fill the space between two lines with silicon dioxide, that approach was out. The aluminum couldn’t take the heat, and there was no silicon between the lines to oxidize. To make the very same silicon dioxide film, we had to change both the starting materials and the equipment.

Take a cross section through a chip and follow a metal line down. You’ll see a series of vertical metal plugs connecting it to the source or drain region of a transistor at the surface of the silicon wafer. Along the way, you’ll pass through several levels of wiring. Lines at different heights cross one another, separated by insulating films. Only where we need a connection do we open a hole in the film and fill it with metal.

<figure><a href="/images/semiconductor-thin-films/cross-section.svg" style="display:block"><img src="/images/semiconductor-thin-films/cross-section.svg" width="760" height="354" alt="Cross section from the second metal layer to the drain" loading="eager" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 1</strong>　Follow the red line from M₂ through a via to M₁, then down the tungsten plug W to the drain D. Click any diagram to enlarge it. The drawings are not to scale.</figcaption></figure>

As a rough estimate, growing all these films accounts for more than half the effort engineers put into fabricating a wafer. Look at just one metal contact and you can count several film formation steps. Besides laying down the lines, filling the holes with metal, and forming the insulating layers, we often have to line the walls of each hole with one or two very thin films first. These help the metal adhere and keep it from diffusing into the surrounding material.

In a wafer fab, you can get a pretty good idea of how a vapor deposition tool is put together just by following the gas flow. The starting materials come from the gas delivery system. Liquids and solids have to be vaporized first. The gases enter the process chamber and flow over a wafer resting on a pedestal. A heater or a radio-frequency (RF) power supply provides the energy for the reaction. A vacuum pump or an exhaust system draws off the remaining gases and reaction byproducts. Any hazardous constituents go through an exhaust treatment system.

Take the covers off some plasma deposition tools and you’ll find gas delivery, pumping, and RF systems much like those in an etcher. One detail worth a look on both tools is the wiring. Which side gets the RF bias affects which surface the ions bombard. Taking advantage of this, a single tool can even fill the gap between two lines with an insulating material while etching away the excess that grows at the mouth of the gap.

## I. How Hot Can We Let a Silicon Wafer Get?

### Silicon Wafers in a Thermal Oxidation Furnace

The thermal oxide between the gate and the channel grows directly on single-crystal silicon. The film is dense and forms a stable interface with the silicon beneath it. Thermal oxidation is a reaction between a solid and a gas. The oxidant comes from outside the furnace, and the silicon comes from the wafer itself. As the oxide film grows thicker, the silicon–oxide interface moves deeper into the wafer.

Take wet oxidation using hydrogen–oxygen combustion as an example. The temperature inside the quartz furnace can exceed 900 °C. Hydrogen burns in oxygen to produce water vapor, which takes part in the oxidation reaction at the silicon surface. If we use O\* to denote the reactive oxygen involved, we can write the film growth reaction in shorthand as Si + 2O\* → SiO₂.

Conventional thermal oxidation works at atmospheric pressure, so there’s no need for vacuum equipment. For very thick oxides, fabs sometimes use high-pressure furnaces. A typical furnace load consists of 50 to 100 wafers lined up in a single quartz boat.

In the early days, wafers were small, and an operator would slide the quartz boat into one end of a horizontal furnace. By the time 200 mm wafers were coming into widespread use, a horizontal furnace tube and its loading mechanism took up a long stretch of floor space. Loading and unloading were also awkward to automate. In a vertical furnace, the tube stands upright and the quartz boat moves in and out automatically on a lift at the bottom. That saves floor space, but you need plenty of clearance overhead. Some fabs have to check the height of their vertical furnaces before they can decide how high to make the cleanroom ceiling.

### How Much More Heat Can the Existing Structures Take?

Once we’ve implanted dopants in the silicon wafer to define the source and drain regions of a transistor, putting the wafer back in a furnace at around 900 °C can cause those dopants to diffuse into the surrounding silicon. The higher the temperature and the longer the wafer stays there, the more likely the doping profile is to shift away from what we designed. In plain terms, what engineers call the “thermal budget” is how much heat the structures we’ve already made can take and for how long.

If another material already covers the silicon surface, we can supply both the silicon and the oxygen from outside. Let a silicon-containing gas react with an oxidant at the wafer surface, and the resulting silicon dioxide can deposit on it. Growing a film by reacting gaseous starting materials this way is called chemical vapor deposition (CVD).

In some conventional processes, temperatures of 550–800 °C work well for depositing relatively dense silicon oxide films by low-pressure CVD. Common reactants include dichlorosilane (SiH₂Cl₂) and nitrous oxide (N₂O). Once the aluminum wiring is in place, we often have to keep subsequent deposition temperatures below 450 °C. At that point we can use silane (SiH₄) and oxygen (O₂) to deposit low-temperature silicon oxide at atmospheric pressure.

Using 500 °C as a rough dividing line between front-end transistor fabrication and back-end metallization gives us a quick way to narrow down the choice of processes. For any given wafer, it still comes down to what materials are already on it and how long we’ll be heating it on this furnace run.

<figure><a href="/images/semiconductor-thin-films/oxidation-cvd.svg" style="display:block"><img src="/images/semiconductor-thin-films/oxidation-cvd.svg" width="760" height="300" alt="Thermal oxidation of silicon and CVD of oxide over aluminum" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 2</strong>　The dashed line on the left marks the original silicon surface. The new silicon–oxide interface lies below it. On the right, silane supplies the silicon for the film.</figcaption></figure>

### The Cleaning Problem in Atmospheric-Pressure CVD

Atmospheric-pressure CVD (AP-CVD) uses heat to drive the reaction. It needs neither a vacuum pump nor an RF power supply, and the exhaust can go straight into the fab’s exhaust system. Back when fabs processed 125 mm (5-inch) wafers, one type of batch tool directed gas vertically toward the wafers. As wafers grew larger, horizontal single-wafer tools became common. The wafers lie flat on trays on a conveyor belt and pass under the gas distribution head one after another at a constant speed.

Once a wafer leaves the reaction zone, its film stops growing. The chamber walls, wafer carriers, and exhaust port stay right where they are, though, and a little more oxide can build up on them with every wafer that goes by. After a while, all these parts need cleaning.

These atmospheric-pressure tools have no means of drawing a vacuum or generating a plasma, so it’s hard to use a plasma to etch away the buildup in place. In the past, that often meant shutting down the tool and taking the parts out for cleaning. Equipment designed specifically to remove oxide with hydrogen fluoride (HF) vapor also found a use in this maintenance step.

### Why Run the Top of a Low-Pressure Furnace a Little Hotter?

To deposit a dense silicon nitride film during front-end processing, we can feed dichlorosilane and ammonia into a low-pressure CVD (LP-CVD) furnace at 700–800 °C. With the pressure down to a few tens of pascals, gas molecules travel farther between collisions and can more readily make their way into the gaps between wafers. These furnaces also see frequent use in high-temperature silicon oxide deposition.

A typical batch furnace has two concentric quartz tubes with heaters wrapped around the outer one. The furnace walls heat up along with the wafers, hence the name “hot-wall furnace.” The wafers sit horizontally in a quartz boat, one above another with space between them. Gas enters at the bottom of the inner tube, flows up past each level of wafers, spills over the top of the inner tube, and flows back down between the two tubes to the vacuum pump.

With that flow pattern, the bottom wafers get the fresh reactants first. As the gas travels up, the reactants are steadily consumed, so their concentration is lower by the time the gas reaches the top. If the temperature is uniform along the entire tube, the top few wafers in a batch tend to end up with thinner films than the ones at the bottom.

In practice, when we tune the furnace, we can set the upper heating zones a little hotter. There are fewer reactants at the top, but the reaction goes a bit faster. With the right temperature settings for each zone, we actually get more uniform film thickness across the batch.

<figure><a href="/images/semiconductor-thin-films/lp-cvd.svg" style="display:block"><img src="/images/semiconductor-thin-films/lp-cvd.svg" width="760" height="380" alt="Gas flow and temperature zones in a vertical low-pressure furnace" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 3</strong>　Gas rises inside the inner tube and returns between the two tubes. The precursor concentration drops from C₁ at the bottom to C₂ at the top. A higher temperature T₂ helps compensate. <a href="/images/semiconductor-thin-films/source-p9.png" hreflang="zh">Original diagram (Chinese)</a></figcaption></figure>

A hot-wall furnace can process many wafers at once, but the whole quartz tube takes time to heat up, and film builds up on the hot tube walls, too. A cold-wall tool heats mainly the pedestal that holds the wafer. The surrounding chamber walls stay cooler, so much less film accumulates there. Many cold-wall tools process just one wafer at a time, so a large batch can take quite a while. Limits on how much heat the pedestal can take, among other factors, keep some low-pressure cold-wall tools operating below 500 °C. These tools are often used to deposit metals.

## II. How Do We Connect a Transistor to a Metal Line?

### The Seam Down the Middle of a Tungsten Plug

In the mid-1980s, as transistors got smaller and smaller, the resistance of polysilicon gates gradually became a problem. One early use of metal CVD was to deposit a layer of tungsten silicide (WSi₂) on top of the polysilicon to form a two-layer gate with lower resistance. You can see another use for tungsten if you cut through a chip.

A layer of insulation separates the source or drain of a transistor from the first level of metal wiring. To connect the two, we first have to open a contact hole in the insulating film. As these holes got narrower, their depth didn’t shrink nearly as much. With the old aluminum sputtering process, quite a bit of aluminum would build up around the opening before the bottom was fully covered. With a gaseous precursor, the gas can get into the hole and deposit a layer of tungsten along the walls, gradually filling the hole. The resulting vertical column of metal is a tungsten plug (W-plug).

We can make tungsten plugs in a cold-wall, single-wafer, low-pressure CVD tool. One process runs at 400–500 °C and a chamber pressure of up to about 1 Pa. It uses first silane and then hydrogen to reduce tungsten hexafluoride (WF₆). Reduction with silane grows a thin layer of tungsten on the surface. Hydrogen then takes over as the reducing agent, gradually building up the tungsten film.

In the 1990s, engineers tried selective deposition, growing tungsten only inside the contact holes. That way, the wafer surface would still be clean when the holes were full. The difficulty in volume production was maintaining that selectivity on every single wafer.

The approach that later came into widespread use added a polishing step. First, blanket tungsten deposition (Blanket W) coats everything with tungsten, inside and outside the holes. Then chemical mechanical planarization of the tungsten (W-CMP) polishes the metal off the insulating film, leaving only the tungsten inside the holes. Cut down the center of a tungsten plug and you’ll often see a fine seam. That’s where the tungsten films growing toward each other from opposite walls of the hole finally met.

<figure><a href="/images/semiconductor-thin-films/tungsten-plug.svg" style="display:block"><img src="/images/semiconductor-thin-films/tungsten-plug.svg" width="760" height="296" alt="A blanket tungsten film and the plug left after polishing" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 4</strong>　The Ti/TiN liner is blue. Red marks the seams where tungsten growing from the walls and floor meets. Polishing removes the overburden but leaves the seams in the plug. <a href="/images/semiconductor-thin-films/source-p10.png" hreflang="zh">Original diagram (Chinese)</a></figcaption></figure>

### Which Chambers Does a Wafer Pass Through Before Tungsten Deposition?

During tungsten deposition, the precursor gas can sometimes slip around the wafer edge and reach the backside. Tungsten doesn’t adhere well there. Particles that flake off can hurt yield and may even hitch a ride on the wafer carrier to other tools. To prevent this, the tool clamps a metal ring down around the wafer edge and blows an inert gas outward through the gap at the back of the wafer to keep the precursor out.

A contact hole exposes silicon at the bottom and an insulating dielectric along the sidewalls. The contact at the bottom has to conduct electricity while keeping tungsten from diffusing into the silicon. Tungsten also adheres poorly to the dielectric on the sidewalls. Lining the hole with titanium and titanium nitride (Ti/TiN) before depositing tungsten gives us both the adhesion and the diffusion barrier we need.

At the time, it was difficult to produce both films reliably by CVD, so fabs connected sputtering and CVD chambers to a common vacuum transfer platform. This combination is known as a Cluster Tool. Follow a wafer through the tool and you’ll see why it makes sense to link these process chambers together.

The wafer first enters a sputter etch chamber. The RF power supply connects to the wafer side, and ions bombard the bottom of the hole, removing the native oxide from the surface of the diffusion region in the silicon and lowering the contact resistance. This step is called reverse sputtering. The wafer then passes through two sputtering chambers in turn, first for Ti and then for TiN. Finally, it goes into the W-CVD chamber for tungsten deposition. All these transfers take place under vacuum, so the freshly cleaned surface never has to see air again between steps.

### Depositing an Insulating Film over Aluminum Lines

Once the aluminum lines are in place, the chip still needs a silicon nitride passivation film over its surface to protect the devices and wiring underneath. The silicon nitride process we looked at earlier runs at 700–800 °C, more than aluminum wiring can take. If we turn the temperature down to around 400 °C in atmospheric-pressure thermal CVD, it’s hard to get silane and ammonia to react sufficiently on heat alone to produce a hydrogenated silicon nitride film suitable for passivation.

In the 1980s, despite concerns that plasma might damage devices, plasma-enhanced chemical vapor deposition (PE-CVD) gradually came into use for this step. A typical tool uses a 13.56 MHz RF power supply to generate the plasma. Electrons pick up energy from the electric field and collide with silane and ammonia molecules, breaking them down into highly reactive radicals. That way, the wafer itself doesn’t have to get nearly as hot.

In a typical capacitively coupled parallel-plate tool, a gas distribution showerhead with many small holes sits above the wafer, and a pedestal supports it from below. One early anode-coupled configuration used the showerhead as the cathode and the pedestal as the anode. Tools of this type later came into use for depositing films with a low dielectric constant (low-k) as well.

When two lines run very close together, there’s another catch to filling the narrow gap between them. The film grows along both sides of the gap. If it grows too fast at the opening, the two sides meet at the top first. From the surface, the gap looks completely filled. Cut through it and you’ll find a void inside.

One type of inductively coupled plasma CVD (ICP-CVD) tool trims the edges of the opening as it deposits the film. An RF coil wound around the outside of the chamber generates a high-density plasma that lets the dielectric deposit fairly quickly. A separate RF bias on the wafer pedestal directs ions at the wafer, shaving back some of the overhang on either side of the opening. Keeping the gap open a little longer gives the space below time to fill in completely.

### Can Sputtered Metal Reach the Bottom of the Hole?

For tungsten, we can use tungsten hexafluoride as a gaseous starting material. For many metals, though, it’s hard to find a suitable precursor. We need a material that’s easy to deliver to the reaction chamber and will decompose or react within the allowed temperature range to leave behind the metal we want. In the past, fabs often used physical vapor deposition (PVD) for metal wiring. Sputtering was the most common PVD method.

In the days of 3-inch and 4-inch wafers, fabs used both thermal evaporation and electron-beam evaporation. Thermal evaporation had trouble with metals that melt at high temperatures. The evaporation source also approximates a point source, so the larger the wafer diameter, the harder it is to deliver the same amount of metal to the center and the edge. For multilevel metallization on large wafers, fabs later turned mostly to single-wafer sputtering tools, where several sputtering chambers can share one transfer system.

To sputter a film, we first pump the chamber down to high vacuum and then admit argon. Comparing typical operating pressures, a sputtering chamber can run about two orders of magnitude below a PE-CVD chamber. Positively charged argon ions (Ar⁺) strike a high-purity metal target, knocking metal atoms off its surface and onto the wafer below. Think back to the reverse sputtering we used to clean the contact holes. This time it’s the target that takes the ion bombardment.

The target is soldered to a water-cooled copper backing plate. Magnets behind it confine electrons near the target surface to maintain a relatively high plasma density. Look at a target that’s been in use for a while and you’ll often see a ring-shaped groove. That’s where the ion bombardment is most intense and the metal wears away fastest. Some manufacturers make that part of the target thicker to get a little more life out of the whole target.

Metal atoms leave the target in all directions. In a deep, narrow hole, most of the atoms coming in at an angle land around the opening or on the sidewalls. Very few make it to the bottom. One early approach was to put a honeycomb collimator between the target and the wafer to let through only particles traveling nearly perpendicular to the wafer. Over time, the metal it intercepted coated the inside of the little openings, narrowing them until the collimator had to be taken out frequently for cleaning or replacement.

In a sputtering setup known as Long Throw, we increase the distance between the target and the wafer. Imagine two atoms leaving the same spot on the target in slightly different directions. The farther they fly, the farther apart they land. Particles traveling at an angle are more likely to hit the chamber walls, so a larger fraction of those that reach the wafer arrive at nearly normal incidence.

<figure><a href="/images/semiconductor-thin-films/sputtering.svg" style="display:block"><img src="/images/semiconductor-thin-films/sputtering.svg" width="760" height="348" alt="Collimation and long-throw sputtering" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 5</strong>　A collimator intercepts oblique trajectories on the left. On the right, the target is farther from the wafer. The red paths reach the wafer. The dashed paths end at the collimator or the chamber wall.</figcaption></figure>

If we’re sputtering a titanium target, we can add nitrogen to the argon, perhaps with a little oxygen as well. Titanium reacts with these gases to form titanium nitride (TiN) or titanium oxynitride (TiON). Controlling the film composition and the structure of its grain boundaries helps impede metal diffusion along those boundaries. This technique is called reactive sputtering.

### Why Etch Trenches Before Filling Them with Copper?

To make aluminum wiring, we start with a blanket layer of aluminum, cover the lines we want to keep with photoresist, and etch away the aluminum around them. The narrower the lines, the higher their resistance and the longer it takes a signal to travel along the interconnects. Switching to copper, a better conductor, lowers the resistance but poses a processing problem. It’s hard to dry-etch copper into fine lines the way we can with aluminum.

So the etch step moved up in the sequence. First we etch trenches for the lines and vias between wiring levels into the insulating film. Then we deposit a barrier layer and sputter on a copper seed layer a few tens of nanometers thick. That thin film of copper provides electrical continuity across the surfaces to be plated. Hook it up to a power supply and we can build up the copper in a plating bath containing copper sulfate and additives. Electrolytic plating is faster than electroless plating, which makes it a good choice for filling trenches and vias.

The final step is CMP. Once we’ve polished down to the insulating film, the copper left in the trenches forms the horizontal lines, and the copper in the vias forms the vertical plugs. Forming both in a single copper fill step is what we call the dual damascene process.

<figure><a href="/images/semiconductor-thin-films/dual-damascene.svg" style="display:block"><img src="/images/semiconductor-thin-films/dual-damascene.svg" width="760" height="285" alt="Etch, copper fill and polishing in dual damascene" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 6</strong>　The trench and via are etched first, then lined, seeded and electroplated. Polishing down to the dashed line leaves the horizontal wire and vertical via connected.</figcaption></figure>

In a fountain plating tool, the wafer serves as the cathode. It sits over the mouth of a cup and rotates slowly with the surface to be plated facing down. A mesh anode sits at the bottom of the cup, and the plating solution jets upward toward the wafer. The current, the concentration of the solution, and its temperature all affect how fast the copper grows. Once the rate is steady, we can control the thickness by timing the plating step.

A wafer goes into the tool dry and has to come out dry for the next process step. To achieve this “dry-in, dry-out” operation, the tool needs rinsing and drying chambers alongside the plating cell. The spent plating solution is collected separately and can go through a recovery process such as distillation. The remaining wastewater then goes to the fab’s wastewater treatment facility.

### Applying a Dielectric Film the Same Way We Apply Photoresist

Besides electroplating, there’s another common way to form a film from a liquid in a wafer fab. Dissolve a dielectric material in an organic solvent and we can coat a wafer with it just as we would with photoresist. First, a vacuum chuck holds the wafer in place. We dispense the coating solution onto the center and spin the wafer at high speed. The liquid spreads outward, leaving a thin layer behind. We then heat the wafer to 300–400 °C to drive off the solvent and cure the film. This is the spin-on dielectric (SOD) process. We can use it to make silicon oxide films as well as low-k and ultralow-k (ULK) films.

Spin coaters are simple in design and relatively inexpensive. Which materials we can use depends on whether we can formulate a suitable coating solution. Some spin-on films are also less stable than thermal oxides or films grown by thermal CVD.

During spin coating, most of the liquid eventually flies off the wafer. Yet a ring of liquid tends to collect right on the slightly rough bevel around the wafer edge, and some of it can even creep around to the backside. That’s why you’ll often see two sets of rinse nozzles on a spin coater, one aimed at the edge and the other at the backside.

Coating solutions are expensive, so it’s a shame to lose so much of the liquid off the edge. A scan coater sweeps several nozzles across the wafer, dispensing the solution as they go. That saves quite a bit of liquid. The catch is that the high-speed rotation of a spin coater also helped rinse the wafer edge and backside. With a scan coater, we have to find another way to do that.

## III. Thin Films Under the Gate and Stress in the Channel

### Why Make the Gate Insulator Thicker Again?

As we saw earlier, a layer of silicon dioxide separated the gate from the channel in early transistors. The gate controlled the charge in the channel through this film. As transistors shrank, the gate got shorter, too. To keep the channel under the gate’s control, engineers made the silicon dioxide film thinner and thinner. Once the film got thin enough, electrons could cross the insulator by quantum tunneling, and gate leakage rose sharply.

It’s easier to see what goes into the choice of material if we think of the gate and the channel as the two plates of a capacitor. For a given plate area, the thinner the insulating film, the greater the capacitance. There’s another way to increase capacitance, too. We can switch to a material with a higher dielectric constant.

Silicon dioxide (SiO₂) has a relative permittivity k of about 4. Switch to a material with a high dielectric constant (high-k), say one with a k greater than 10, and we can make the film thicker for the same capacitance. Electrons then have a harder time tunneling through.

When many high-k materials come into direct contact with single-crystal silicon, though, the interface is less stable than the one between SiO₂ and silicon. In practice, engineers often leave a very thin layer of SiO₂ on the silicon surface and grow the high-k film on top. HfSiO(N)/SiO₂ and HfAlO(N)/SiO₂ are two examples of such stacks.

### How Atomic Layer Deposition Controls Film Thickness

The entire gate dielectric is only a few nanometers thick, and even that has to be divided into several layers of different materials. A small error in the thickness of just one layer can affect device performance. This is where atomic layer deposition (ALD), a technique that dates back to the 1970s, comes in handy.

In conventional thermal CVD, two reactants can enter the chamber at the same time. In a typical ALD process, the two go in separately, with a thorough chamber purge in between. Let’s call the reactants A and B. One deposition cycle takes four steps.

1. Introduce A. Molecules of A bind to sites on the wafer surface where they can react. Once all those sites are occupied, it’s hard to get the surface to adsorb another layer even if A keeps flowing.
2. Flow an inert gas through the chamber to sweep out the remaining A and the reaction byproducts.
3. Introduce B. It reacts with the material left on the surface to form the desired film, leaving a fresh surface for the next cycle.
4. Purge again with an inert gas to remove excess B and the byproducts, then start the next cycle.

In the first step, the surface reaction stops on its own even as A keeps flowing. This is what “self-limiting” means. Once both surface reactions have gone to completion, the thickness added in each cycle is fairly consistent. By measuring the approximate growth per cycle and then choosing how many cycles to run, we can control film thickness on the atomic scale. One point is easy to miss here. Reaching saturation doesn’t guarantee that each cycle deposits exactly one complete layer of atoms.

<figure><a href="/images/semiconductor-thin-films/ald-cycle.svg" style="display:block"><img src="/images/semiconductor-thin-films/ald-cycle.svg" width="760" height="352" alt="Two precursor pulses and two purges in one ALD cycle" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 7</strong>　Follow steps 1 through 4. Gold marks sites occupied by A. Blue shows the surface after reaction with B. Argon purges the chamber in this example. The dots represent sites, not a complete atomic layer per cycle. <a href="/images/semiconductor-thin-films/source-p20.png" hreflang="zh">Original diagram (Chinese)</a></figcaption></figure>

This also explains why so much work goes into designing gas delivery nozzles for ALD tools. By the time the reaction is complete near the gas inlet, areas farther away and the bottoms of deep holes may still have seen too little reactant. Switch to the purge at that point and the film will come out thicker in some places than in others. Equipment makers use thermal fluid simulations to compare gas flow patterns for different nozzle designs. The aim is for the reaction to finish on every wafer in the batch before the gas pulse ends.

Each small increment of film takes two reactant pulses and two purges, so growing a thick film takes quite a while. ALD makes economic sense for very thin films with tight thickness tolerances, such as high-k gate dielectrics. To boost throughput, some semi-batch systems process 6 wafers at a time, each 300 mm in diameter. Researchers are also exploring ALD for the ferromagnetic layers in magnetoresistive random-access memory (MRAM) and the ferroelectric layers in ferroelectric random-access memory (FeRAM).

### Growing Silicon Germanium in the Source and Drain

One way to get carriers through the channel faster is to shorten the channel. Another is to get the carriers to move faster in the same electric field. Changing the spacing of the silicon crystal lattice can change carrier mobility. One tool often used to make strained-silicon transistors has been around for a long time. It’s called an epitaxial reactor (Epi).

Grow another layer of silicon on single-crystal silicon and the incoming atoms line up with the lattice underneath, extending the single crystal. This is called homoepitaxy. In the early days of bipolar transistors, a silicon epitaxial layer helped lower collector resistance. Early CMOS processes also used it to suppress latch-up, reducing the risk of an unintended conduction path forming inside the device.

Some silicon epitaxy processes run at temperatures above 1,000 °C. In the days of small wafers, some batch epitaxial reactors used a bell jar with a rotating platter. Others were cylindrical. Many used induction coils for heating. Once 200 mm and 300 mm wafers became widespread, the more common design processed one wafer at a time, using high-power lamps to heat it through the quartz chamber walls.

To make strained silicon, we can switch the epitaxial layer to silicon germanium (SiGe), which has a larger lattice spacing than silicon. Growing one material on a crystal of another, following the underlying lattice, is called heteroepitaxy.

Take a pMOS transistor. We etch a recess in each of the source and drain regions on either side of the channel, then grow SiGe epitaxially in the recesses. At its natural lattice spacing, the SiGe would take up more room. With the surrounding silicon crystal constraining the SiGe on both sides, the silicon channel in between gets squeezed. This compressive stress changes the lattice spacing in the channel and helps increase hole mobility. For an nMOS transistor, the usual approach is to apply tensile stress to increase electron mobility.

<figure><a href="/images/semiconductor-thin-films/sige-channel.svg" style="display:block"><img src="/images/semiconductor-thin-films/sige-channel.svg" width="760" height="304" alt="Compressive strain from SiGe in a pMOS transistor" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 8</strong>　SiGe in the source S and drain D compresses the silicon channel beneath the gate G. The red arrows show the direction of compression.</figcaption></figure>

Stress can also come from above. Deposit a silicon nitride (Si₃N₄) film with built-in stress over the channel and the silicon underneath feels that stress, too. Earlier, we saw silicon nitride protecting aluminum wiring. Here we’re putting its mechanical properties to work.

## IV. Stacking Transistors and Packing Metal Lines Closer Together

In a fin field-effect transistor (FinFET), the silicon channel stands upright like a narrow fin, and the gate wraps around the top and both sides. In a gate-all-around (GAA) nanosheet transistor, the channel takes the form of several thin sheets stacked one above another. The gate has to reach into the gaps between sheets to wrap all the way around each one. The gate dielectric and metal gate that we used to form on the surface of a silicon wafer now have to cover even the undersides of the suspended sheets.

GAA nanosheets began to enter volume production with the 2 nm and Intel 18A generation of processes. Intel 18A also uses a backside power delivery technology called PowerVia, which moves some of the power lines to the back of the wafer to free up room for signal lines on the front.

If we stack the nMOS and pMOS transistors, too, where do we bring out the contacts to the lower transistor? And how do we tune the gates of the two transistors independently? Several experiments reported in 2025–2026 by Belgium’s Interuniversity Microelectronics Centre (imec) help illustrate both problems.

### From Nanosheets to Vertically Stacked Transistors

Look down on a pair of transistors in a CMOS circuit. With the nMOS and pMOS transistors side by side, the height of the standard cell has to allow for the gap between them. To fit more standard cells into the same area, we can narrow that gap or move one transistor on top of the other.

According to imec’s 2026 update to its logic technology roadmap, the A14 (1.4 nm) node, expected to enter volume production around 2028, will still use GAA nanosheets. The roadmap gives a contacted gate pitch (CPP) of 45 nm and a standard cell height of 115 nm, or about 5.5 routing tracks. As we scale down further toward A10 (1 nm), it gets very hard to bring the two types of transistors any closer together in a conventional nanosheet design.

At the 2025 VLSI Symposium, imec presented an intermediate design called the Outer-wall Forksheet. It reuses many of the nanosheet process steps and narrows the gap between nMOS and pMOS while retaining a continuous silicon spine (Si spine). A bit like the fin at the base of a FinFET, this spine provides a continuous single-crystal silicon surface for source/drain epitaxy. The SiGe source and drain regions we discussed earlier nucleate on this surface and can still exert stress on the channel as dimensions shrink.

Another arrangement is the complementary field-effect transistor (CFET). The nMOS and pMOS transistors sit one above the other, so much of their area overlaps when viewed from above. The lateral gap that used to separate them no longer takes up any of the standard cell height.

On this roadmap, imec lists the CFET as a leading candidate for the A7 (0.7 nm) node. The design target for around 2033 is a standard cell height of about 80 nm, or 4.5 routing tracks. By A3 (0.3 nm), around 2038, imec envisions bringing the cell height down further to 50 nm, or about 3 routing tracks. These dates and dimensions are R&D targets. The current, resistance, and yield figures below come from actual test devices.

### Backside Contacts for the Bottom Transistor

The most direct way to make connections to a pair of stacked transistors is to etch holes from the front of the wafer. To reach the bottom transistor, a hole has to run all the way down alongside the top device. The deeper the hole, the harder it is to control the resistance of the metal contact. We also have to make room for it between the top transistor’s source and drain regions and the frontside wiring. Here’s one advantage of a backside power delivery network (BSPDN) for CFETs. Once we flip the wafer over, we have a much shorter path from the back to the source or drain of the bottom transistor.

How large a backside contact we can make, though, depends on an epitaxy step that takes place before we flip the wafer.

Take a monolithic CFET with a pMOS transistor on the bottom. Forming its source and drain calls for epitaxial growth of boron-doped silicon germanium (SiGe:B). If we plan to wait until we’ve flipped the wafer to form the backside dielectric isolation (BDI) layer, the silicon substrate underneath is still exposed when we grow the SiGe. Both the channel ends and the substrate are single-crystal silicon, so crystal growth can start in both places. As the SiGe grows out from the channel ends, it also grows up from the substrate.

The amount of SiGe that grows up from the substrate varies, and it takes up the very space we’ll need for the contact metal. By the time we flip the wafer, it’s too late for the isolation layer to help.

At the 2026 VLSI Symposium and in a technical report that September, imec described a way to form the backside dielectric isolation layer ahead of time from the front of the wafer (Frontside-formed BDI). At the outset, when alternating layers of silicon and silicon germanium are grown to form the Si/SiGe superlattice, the process adds an extra SiGe layer with a higher germanium content. This layer holds the space only temporarily and will be removed later, hence the name “sacrificial layer.”

The original process already has a step that forms a middle dielectric isolation (MDI) layer between the upper and lower gates. During that step, we can also selectively remove the germanium-rich SiGe layer and fill the space it leaves with an insulating dielectric. This lets us use the equipment already in place. By the time we grow the bottom source and drain epitaxially, the silicon underneath is covered. The SiGe grows only where we want it, from the ends of the channel.

In this set of monolithic CFET experiments, the access resistance of the bottom pFET dropped from 1,753 Ω·μm to 378 Ω·μm, and the drive current rose by a factor of 5. Here, the device survival rate is the fraction of bottom pFETs that still worked properly in testing. It rose from 45% to 85%.

<figure><a href="/images/semiconductor-thin-films/cfet-bdi.svg" style="display:block"><img src="/images/semiconductor-thin-films/cfet-bdi.svg" width="760" height="324" alt="Where SiGe:B can nucleate during bottom pFET source/drain epitaxy" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 9</strong>　In A the exposed substrate also seeds growth. In B the blue dielectric formed from the front blocks growth from below. The report calls the quantity that fell from 1,753 to 378 Ω·μm the access resistance. <a href="https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell" hreflang="en">imec · VLSI 2026</a></figcaption></figure>

### Tuning the Threshold Voltage in a Narrow Gap Between Nanosheets

On the same chip, some circuits need to switch as fast as possible, while for others the bigger concern is how much current leaks through in the off state. Designers need transistors with several different threshold voltages (Vₜ). In the past, engineers often varied the type and thickness of the work function metal in the gate to set the gate voltage at which a transistor begins to conduct.

Today, the gap between two adjacent suspended silicon nanosheets is just over 10 nm wide. Both surfaces facing the gap first need a coating of gate dielectric. Add several layers of metal of different thicknesses, and there’s very little room left for the subsequent fill.

Another approach is to use ALD to deposit an extremely thin film of a material such as lanthanum oxide. The lanthanum (La) forms electric dipoles near the interface between SiO₂ and hafnium dioxide (HfO₂). A slight separation of positive and negative charges here changes the electric potential on either side of the interface, which in turn adjusts the threshold voltage. To make devices with multiple threshold voltages (Multi-Vₜ) this way, we also have to decide at what point in the growth of the gate dielectric to introduce the lanthanum-containing material.

If we leave it until the end (Dipole-last), we first grow the HfO₂, then deposit the lanthanum-containing material on top and use high temperatures to drive the lanthanum down close to the interface. This extra heating step may exceed the thermal budget of the bottom transistor, which is already in place. If we introduce the material at the very beginning (Dipole-first), the thin interfacial layer is vulnerable to damage when we later pattern and etch different regions.

At the 2026 VLSI Symposium, imec reported a Dipole-middle process. The first step is to deposit part of the gate dielectric. Then comes the lanthanum-containing material, followed by the rest of the gate dielectric. That way, a layer of dielectric already protects the interfacial layer during patterning, and the lanthanum has a shorter distance to diffuse. In the tight confines of a CFET gate, this sequence makes it possible to reach the desired low threshold voltage at a lower processing temperature.

### Ruthenium Interconnects at a 16 nm Pitch

Remember the thin barrier layer we came across earlier in copper wiring? Copper readily diffuses into the surrounding dielectric, so before we fill a trench with copper, we have to line the bottom and both sidewalls with this film. Sketch the trench on paper and draw a line down each side. It’s easy to see the problem we run into as the wires get narrower. We can halve the width of the trench, but it’s much harder to halve the thickness of those two lines.

When the local interconnect layers closest to the transistors reach metal pitches of 18 nm, 16 nm, or even less, the barrier takes up nearly half the cross-sectional area of the trench in some designs. The copper line that fits in the remaining space is already narrower than the mean free path of an electron. Electrons scatter more often at the surface of the wire and at grain boundaries, raising the resistivity of the copper itself.

To compare two metals at this point, we need to ask two questions. For the same trench width, how much cross-sectional area does each leave available to carry current? And what is the resistivity of each metal once we make it into a narrow wire? One alternative imec is studying is ruthenium (Ru). Ruthenium is slow to diffuse into the surrounding dielectric, so in some designs we can dispense with the barrier. At very small line widths, a ruthenium wire can end up with a lower resistance than a copper one.

Switching to ruthenium also lets us change the order in which we make the wires. Because we can dry-etch ruthenium directly, we can form the upper lines the way we used to make aluminum wiring. We still have to fill the vias underneath. Semi-damascene is the name for this combination.

First, deposit metal into the vias. Once they’re full, keep depositing until a continuous layer of ruthenium of sufficient thickness covers the surface. Next, etch that layer directly into tall, narrow lines. Only then do we fill the spaces between them with an insulating dielectric. Air-gap designs deliberately leave pockets of air between the lines to reduce parasitic capacitance.

In cross section, these air gaps look a bit like the voids we tried to avoid earlier when depositing insulating films. When a gap accidentally pinches off during filling, it’s hard to control where a void will form or how big it will be. To use air gaps for insulation, we have to specify their location and size at the design stage.

The estimated cost of this process is close to that of conventional copper dual damascene. It also lets us form a fully self-aligned via (FSAV). After gap fill, we take advantage of differences in how the materials respond to etching to remove the silicon nitride selectively, then apply a controlled amount of overetch to the ruthenium. The edges of the metal lines above and below now help define where the via goes. Even if the patterns on the two layers are slightly misaligned during extreme ultraviolet (EUV) lithography, the via is less likely to touch a neighboring line and cause a short.

At the 2025 International Interconnect Technology Conference (IITC), imec reported a series of experiments on ruthenium interconnects. The researchers used pattern inversion, adjusted the SiO₂ gap-fill process, and changed the ruthenium etch sequence to reduce oxidation of the silicon nitride (SiN) hard mask and prevent metal bridges from forming between adjacent lines. The resulting ruthenium lines had a pitch of 16 nm and an average resistance per unit length of 656 Ω/μm. That 16 nm is the distance from the center of one line to the center of the next.

<figure><a href="/images/semiconductor-thin-films/ru-pitch.svg" style="display:block"><img src="/images/semiconductor-thin-films/ru-pitch.svg" width="760" height="296" alt="Center-to-center pitch of adjacent ruthenium lines" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 10</strong>　The 16 nm pitch runs from the center of one ruthenium line to the center of the next. It includes both a line width and a gap. <a href="https://www.imec-int.com/en/press/imec-demonstrates-16nm-pitch-ru-lines-record-low-resistance-obtained-using-semi-damascene" hreflang="en">imec · IITC 2025</a></figcaption></figure>

In March 2026, imec took delivery of ASML’s EXE:5200 high-numerical-aperture extreme ultraviolet (High-NA EUV) lithography system. When we use it to study wiring at even tighter pitches, several questions remain after lithography. Can we etch tall, narrow ruthenium lines cleanly and uniformly? Can we deposit ruthenium consistently without a barrier? Once we’ve filled the gaps, will neighboring lines stay reliably insulated from one another?

### What Happens as the Silicon Channel Gets Even Thinner?

Look farther out along imec’s roadmap to nodes such as A2 (0.2 nm), and researchers are considering devices with channel lengths under 10 nm. It’s worth keeping two dimensions straight here. We measure channel length in the direction from source to drain and channel thickness perpendicular to the surface of the nanosheet. For the gate to keep a shorter channel under control, we often have to make the nanosheet thinner, too.

Once the silicon channel is less than 10 nm thick, thinning it further can bring a marked drop in carrier mobility and on-current. That’s why two-dimensional semiconductors, which are only a few atoms thick to begin with, have emerged as candidates. One family imec is studying is the transition metal dichalcogenides (MX₂). For example, molybdenum disulfide (MoS₂) could serve as the n-type channel and tungsten diselenide (WSe₂) as the p-type channel.

Even the doping step poses a challenge when we try to turn a film like this into a working transistor. In silicon devices, ion implantation is a common way to introduce dopants at a specified depth to adjust the threshold voltage and lower resistance. A two-dimensional material is only a few atoms thick in all. If incoming ions knock atoms out of the lattice, the defects they leave behind can seriously impede charge transport. Researchers are studying both electrostatic doping and surface doping. How to control the effects of doping consistently in volume production remains an open question.

Making contact with metal electrodes is difficult, too. Electrons entering a semiconductor from a metal may encounter a Schottky barrier at the contact. In silicon, we can combine heavy doping of the contact region with a metal silicide to lower contact resistance. It’s hard to apply the same recipe to a material just a few atomic layers thick, and source and drain contact resistances tend to run high.

Another advantage of silicon is that the same material works for both nMOS and pMOS. Among the two-dimensional candidates available today, a material that’s good at transporting electrons may be less suited to transporting holes. If we use the molybdenum and tungsten compounds mentioned above, we’ll have to grow two different semiconductors in the same CFET stack. The first material will have to withstand the temperature and reactants we use to grow the second.

One idea is to start with two-dimensional materials in planar devices with less demanding performance requirements. That would give us experience with film formation and contact processes and let products that enter production early absorb some of the R&D costs.

The CMOS 2.0 approach that imec discusses in its 2026 roadmap considers process choices across an entire system on a chip (SoC). Different blocks on a chip have different requirements for device speed, wiring density, and cost. We can divide the chip into tiers by function, choose a suitable device architecture and film formation process for each tier, then connect the finished tiers with high-density three-dimensional interconnects. That way, only the parts that really benefit from scaling need the most expensive advanced processes.

When we grow a thermal oxide, we leave the silicon surface exposed in the furnace so the oxidant can react with it. By the time we get to CFETs, even deciding which tiny patch of silicon to leave exposed means thinking several process steps ahead. When we grow the bottom source and drain, the silicon at the channel ends has to be exposed, but the silicon substrate right next to it needs a coating of insulating film beforehand. How much room we’ll have for the backside metal contact once we flip the wafer over is already determined when we grow the silicon germanium on the front.

<p style="font-size:.87em;color:var(--text);border-top:1px solid var(--rule);padding-top:1em">Figures 3, 4, 5, 7 and 8 draw on diagrams from iFrog Technology’s article on semiconductor film deposition equipment (October 11, 2024). The original illustrations for figures 3, 4 and 7 appear on pages 9, 10 and 20.</p>
