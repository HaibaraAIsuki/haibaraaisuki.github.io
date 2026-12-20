---
title: "How Thin-Film Processes Evolved in Chipmaking"
description: "The oxide under a gate can grow directly on silicon. The oxide between aluminum lines needs a different process. Follow the changes from oxidation furnaces to tungsten plugs, atomic layer deposition and backside contacts in stacked transistors."
date: 2026-12-20
category: Semiconductor manufacturing
tags: [CVD, ALD, CFET]
draft: false
---

A thin film is a layer of material formed on a wafer to a specified thickness and composition. Some films grow by consuming material from the wafer surface itself. In thin-film deposition, we bring in material that sticks to the surface or reacts there to form the film. At the front end of wafer fabrication, an insulating film separates the gate from the channel. In the middle-of-line stage, metal fills the contact holes that connect the transistors to the first wiring level. At the back end, insulating films keep neighboring metal lines apart at each wiring level.

## 01 Film formation and how it works

In the early days of silicon-gate transistors, we needed a layer of silicon dioxide under the gate. We could grow it simply by putting a silicon wafer in a furnace at over 900 °C and letting the silicon surface oxidize. Once we had laid down aluminum lines on the chip and needed to fill the space between two lines with silicon dioxide, that approach was out. The aluminum couldn’t take the heat, and there was no silicon between the lines to oxidize. To make the very same silicon dioxide film, we had to change both the starting materials and the equipment.

### 1.1 Where films go, from the gate to the wiring

Take a cross section through a chip and follow a metal line down. You’ll see a series of vertical metal plugs connecting it to the source or drain region of a transistor at the surface of the silicon wafer. Along the way, you’ll pass through several levels of wiring. Lines at different heights cross one another, separated by insulating films. Only where we need a connection do we open a hole in the film and fill it with metal.

<figure><a href="/images/semiconductor-thin-films/cross-section.svg" style="display:block"><img src="/images/semiconductor-thin-films/cross-section.svg" width="760" height="354" alt="Cross section from the second metal layer to the drain" loading="eager" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 1</strong>　Follow the red line from M₂ through a via to M₁, then down the tungsten plug W to the drain D. Click any diagram to enlarge it. The drawings are not to scale.</figcaption></figure>

The wafer returns to a deposition tool many times along this route. Sometimes the film must cover the entire wafer. Sometimes a crystal should grow only on exposed silicon. At the tungsten plug in the drawing, two very different jobs follow one another. First line the walls with a film thin enough to leave almost all the space available. Then fill every bit of the space that remains.

<div id="silicon-wafers-in-a-thermal-oxidation-furnace" aria-hidden="true"></div>

### 1.2 Where thermal oxidation and CVD get their silicon

The thermal oxide between the gate and the channel grows directly on single-crystal silicon. The film is dense and forms a stable interface with the silicon beneath it. Thermal oxidation is a reaction between a solid and a gas. The oxidant comes from outside the furnace, and the silicon comes from the wafer itself. As the oxide film grows thicker, the silicon–oxide interface moves deeper into the wafer.

If another material already covers the silicon surface, we can supply both the silicon and the oxygen from outside. Let a silicon-containing gas react with an oxidant at the wafer surface, and the resulting silicon dioxide can deposit on it. Growing a film by reacting gaseous starting materials this way is called chemical vapor deposition (CVD).

<figure><a href="/images/semiconductor-thin-films/oxidation-cvd.svg" style="display:block"><img src="/images/semiconductor-thin-films/oxidation-cvd.svg" width="760" height="300" alt="Thermal oxidation of silicon and CVD of oxide over aluminum" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 2</strong>　The dashed line on the left marks the original silicon surface. The new silicon–oxide interface lies below it. On the right, silane supplies the silicon for the film.</figcaption></figure>

### 1.3 How sputtering, atomic layer deposition and plating deliver material

Put a metal target opposite the wafer and knock atoms out of it with ions. The ejected atoms travel to the wafer. This is sputtering, a form of physical vapor deposition (PVD). Another option is to expose the surface to two vapors in turn, letting each reaction stop on its own. Repeating that cycle builds up a film by atomic layer deposition (ALD).

A liquid can supply the material too. In electroplating, copper ions in solution gain electrons at a conducting surface and deposit as metal. There is also a separate question of crystal order. When the new crystal must follow the orientation of the one beneath it, we need epitaxy. A chemical formula alone tells us little about which tool to choose.

## 02 What the film must do and where it must grow

<div id="ii-how-do-we-connect-a-transistor-to-a-metal-line" aria-hidden="true"></div>

### 2.1 Where a contact must conduct and where it must insulate

Look at just one metal contact and you can count several film formation steps. Besides laying down the lines, filling the holes with metal, and forming the insulating layers, we often have to line the walls of each hole with one or two very thin films first. These help the metal adhere and keep it from diffusing into the surrounding material.

A layer of insulation separates the source or drain of a transistor from the first level of metal wiring. To connect the two, we first have to open a contact hole in the insulating film. As these holes got narrower, their depth didn’t shrink nearly as much. With the old aluminum sputtering process, quite a bit of aluminum would build up around the opening before the bottom was fully covered. With a gaseous precursor, the gas can get into the hole and deposit a layer of tungsten along the walls, gradually filling the hole. The resulting vertical column of metal is a tungsten plug (W-plug).

A contact hole exposes silicon at the bottom and an insulating dielectric along the sidewalls. The contact at the bottom has to conduct electricity while keeping tungsten from diffusing into the silicon. Tungsten also adheres poorly to the dielectric on the sidewalls. Lining the hole with titanium and titanium nitride (Ti/TiN) before depositing tungsten gives us both the adhesion and the diffusion barrier we need.

Take the wafer just after the contact etch. The bottom of the hole must connect to the intended region of silicon. The dielectric around it must stay intact. By the time the next wiring level goes down, every plug top must be exposed, with no metal left on the field to short neighboring plugs together.

<div id="i-how-hot-can-we-let-a-silicon-wafer-get" aria-hidden="true"></div>

<div id="how-much-more-heat-can-the-existing-structures-take" aria-hidden="true"></div>

### 2.2 How much heat and stress the existing layers can take

Once we’ve implanted dopants in the silicon wafer to define the source and drain regions of a transistor, putting the wafer back in a furnace at around 900 °C can cause those dopants to diffuse into the surrounding silicon. The higher the temperature and the longer the wafer stays there, the more likely the doping profile is to shift away from what we designed. In plain terms, what engineers call the “thermal budget” is how much heat the structures we’ve already made can take and for how long.

Even within the thermal budget, stress in a film can bow the wafer. Poor adhesion may show up as delamination during polishing or thermal cycling. To compare two deposition conditions, record wafer curvature before and after deposition, surface roughness, and any peeling during the steps that follow.

### 2.3 Wafer uniformity, step coverage and gap fill

A map of thickness from center to edge tells us how much the film varies within one wafer. Repeat the same map on every wafer and compare the means to see wafer-to-wafer variation. Both checks can pass while a contact is still defective.

Suppose we measure 10 nm on the field, 8 nm halfway down a sidewall and 4 nm at the bottom center. Relative to the field, sidewall coverage is 80% and bottom coverage only 40%. We also need to check continuity where the liner is thinnest. Once tungsten goes in, we look for voids, check isolation between plugs after polishing and measure the resistance of each connection.

<figure><a href="/images/semiconductor-thin-films/coverage.svg" style="display:block"><img src="/images/semiconductor-thin-films/coverage.svg" width="760" height="294" alt="Wafer sampling sites, local liner thicknesses and a void in a plug" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 3</strong>　A samples several sites on a wafer. B shows illustrative thicknesses in nm on the field, wall and bottom. In C a closed metal surface conceals a void.</figcaption></figure>

## 03 Equipment and system architecture

### 3.1 Coordinating gas delivery, heating and pumping

In a wafer fab, you can get a pretty good idea of how a vapor deposition tool is put together just by following the gas flow. The starting materials come from the gas delivery system. Liquids and solids have to be vaporized first. The gases enter the process chamber and flow over a wafer resting on a pedestal. A heater or a radio-frequency (RF) power supply provides the energy for the reaction. A vacuum pump or an exhaust system draws off the remaining gases and reaction byproducts. Any hazardous constituents go through an exhaust treatment system.

Imagine a sealed chamber with only an inlet. Feed in gas and the pressure rises. Add a pump and pressure still varies with inlet flow. To change flow while holding pressure steady, meter the incoming gas with a mass flow controller (MFC) and place a throttle valve on the exhaust. A pressure gauge feeds the controller. When pressure rises above the set point, the controller opens the exhaust further. When it falls, the valve closes partway.

<figure><a href="/images/semiconductor-thin-films/reactor.svg" style="display:block"><img src="/images/semiconductor-thin-films/reactor.svg" width="760" height="376" alt="Reactant lines, heated support and pressure feedback loop in a deposition chamber" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 4</strong>　A and B have separate valves. Inert gas enters through a third line. Solid lines carry gas, dashed red lines carry signals. The controllers compare pressure P and temperature T with their set points P₀ and T₀ to adjust the exhaust valve and heater power. <a href="https://www.asm.com/our-technology-products/ald" hreflang="en">ASM · ALD</a></figcaption></figure>

The heater can work in much the same way. But the thermocouple measures temperature at its mounting point and the gauge measures total pressure at its port. Two runs with identical traces can still differ in precursor partial pressure, wafer surface temperature and film thickness at the bottom of a hole.

### 3.2 Heat distribution in a batch furnace and a single-wafer chamber

To deposit a dense silicon nitride film during front-end processing, we can feed dichlorosilane and ammonia into a low-pressure CVD (LP-CVD) furnace at 700–800 °C. With the pressure down to a few tens of pascals, gas molecules travel farther between collisions and can more readily make their way into the gaps between wafers. These furnaces also see frequent use in high-temperature silicon oxide deposition.

A typical batch furnace has two concentric quartz tubes with heaters wrapped around the outer one. The furnace walls heat up along with the wafers, hence the name “hot-wall furnace.” The wafers sit horizontally in a quartz boat, one above another with space between them. Gas enters at the bottom of the inner tube, flows up past each level of wafers, spills over the top of the inner tube, and flows back down between the two tubes to the vacuum pump.

A hot-wall furnace can process many wafers at once, but the whole quartz tube takes time to heat up, and film builds up on the hot tube walls, too. A cold-wall tool heats mainly the pedestal that holds the wafer. The surrounding chamber walls stay cooler, so much less film accumulates there. Many cold-wall tools process just one wafer at a time, so a large batch can take quite a while. Limits on how much heat the pedestal can take, among other factors, keep some low-pressure cold-wall tools operating below 500 °C. These tools are often used to deposit metals.

### 3.3 RF power, the sputter target and its cooled backing plate

Take the covers off some plasma deposition tools and you’ll find gas delivery, pumping, and RF systems much like those in an etcher. One detail worth a look on both tools is the wiring. Which side gets the RF bias affects which surface the ions bombard. Taking advantage of this, a single tool can even fill the gap between two lines with an insulating material while etching away the excess that grows at the mouth of the gap.

In a DC magnetron sputtering tool the metal target is held at a negative potential. In the low-pressure argon discharge, positive ions accelerate toward the target and knock out metal atoms. To clean the wafer instead, bias the wafer side. We will use this sputter clean at the bottom of a contact hole.

The target is soldered to a water-cooled copper backing plate. Magnets behind it confine electrons near the target surface to maintain a relatively high plasma density. Look at a target that’s been in use for a while and you’ll often see a ring-shaped groove. That’s where the ion bombardment is most intense and the metal wears away fastest. Some manufacturers make that part of the target thicker to get a little more life out of the whole target.

If we’re sputtering a titanium target, we can add nitrogen to the argon, perhaps with a little oxygen as well. Titanium reacts with these gases to form titanium nitride (TiN) or titanium oxynitride (TiON). Controlling the film composition and the structure of its grain boundaries helps impede metal diffusion along those boundaries. This technique is called reactive sputtering.

### 3.4 Keeping air and incompatible reactants out of the wrong place

A load lock with two doors separates the atmosphere from the vacuum transfer chamber. Close the outer door, pump down to the transfer pressure and only then open the inner door for the robot. The process chambers can stay under vacuum as wafers enter and leave.

In temporal ALD, the two vapors must arrive at different times. Fast valves define each pulse. Short lines with little dead volume make purging easier. Gas that continues to bleed out of a branch after its valve shuts can meet the next reactant too soon.

## 04 First principles of film growth

### 4.1 From adsorption and diffusion to a connected film

An atom striking the surface may bounce off or adsorb. Thermal motion can carry an adsorbed atom to a neighboring site or allow it to desorb. A few atoms together can form a stable nucleus. Further atoms join the islands. As the islands grow and touch, the first conducting path can span the surface while large patches of substrate remain bare.

<figure><a href="/images/semiconductor-thin-films/islands.svg" style="display:block"><img src="/images/semiconductor-thin-films/islands.svg" width="760" height="253" alt="Top views of isolated metal islands, the first conducting path and a closed film" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 5</strong>　Top view of a metal growing in islands. In B the two electrodes are connected, yet gray substrate is still visible. Only in C does the film cover the whole surface. <a href="https://www.mdpi.com/2079-4991/10/11/2225" hreflang="en">Colin et al. · Nanomaterials</a></figcaption></figure>

If metal covers half the area to an average depth of 2 nm, dividing volume by total area gives an equivalent thickness of 1 nm. A continuous 1 nm film would give the same number. For a diffusion barrier, even a single pinhole deserves investigation.

### 4.2 When transport or surface reaction sets the growth rate

Consider thermal CVD on a flat wafer. Assume a single limiting reactant, first-order surface kinetics and no gas-phase reaction in the boundary layer. At steady state the net flux to the surface equals the rate of consumption there per unit area. Equating them eliminates the hard-to-measure surface concentration.

$$
J=h_g(C_g-C_s)=k_s C_s
$$

$$
J=\frac{h_g k_s}{h_g+k_s}\,C_g
$$

Here $C_g$ and $C_s$ are the bulk and near-surface concentrations in mol/m³. The mass transfer coefficient $h_g$ and the surface reaction rate constant $k_s$ both have units of m/s. The resulting $J$ is the molar consumption flux in mol·m⁻²·s⁻¹. Converting it to thickness per second also requires the reaction stoichiometry and the film density.

When $k_s$ is much smaller than $h_g$, the surface cannot keep up. Raising temperature to accelerate the reaction often works well. When $k_s$ greatly exceeds $h_g$, the surface is waiting for material. Extra heat then buys little. Look at flow and concentration. This [simple model](https://cns1.rc.fas.harvard.edu/facilities/docs/Chemical%20Vapor%20Deposition%20by%20LX.pdf#page=5) distinguishes the two limits. Deep holes and saturating ALD reactions also require us to track transport inside the hole and the sites still available.

### 4.3 How mean free path and the opening affect trajectories

For a dilute gas of a single species in the hard-sphere approximation, the mean free path $\lambda$ scales as absolute temperature divided by pressure. Halving pressure at constant temperature doubles it. Fewer collisions help sputtered particles retain their original direction. The opening determines which directions are useful.

Look up from the bottom center of a straight cylindrical hole of depth $H$ and diameter $W$. The half-angle of the visible cone is $\arctan(W/2H)$. At an aspect ratio of 10 to 1, the wall cuts off the view just 2.9° from vertical. This limit applies to straight paths. Gas molecules may leave the wall again after a collision. How far they get depends in part on how often they are consumed at each encounter.

<div id="how-atomic-layer-deposition-controls-film-thickness" aria-hidden="true"></div>

### 4.4 How self-limiting reactions turn ALD cycles into thickness

In conventional thermal CVD, two reactants can enter the chamber at the same time. In a typical ALD process, the two go in separately, with a thorough chamber purge in between. Let’s call the reactants A and B. One deposition cycle takes four steps.

1. Introduce A. Molecules of A bind to sites on the wafer surface where they can react. Once all those sites are occupied, it’s hard to get the surface to adsorb another layer even if A keeps flowing.
2. Flow an inert gas through the chamber to sweep out the remaining A and the reaction byproducts.
3. Introduce B. It reacts with the material left on the surface to form the desired film, leaving a fresh surface for the next cycle.
4. Purge again with an inert gas to remove excess B and the byproducts, then start the next cycle.

In the first step, the surface reaction stops on its own even as A keeps flowing. This is what “self-limiting” means. Once both surface reactions have gone to completion, the thickness added in each cycle is fairly consistent. By measuring the approximate growth per cycle and then choosing how many cycles to run, we can control film thickness on the atomic scale. One point is easy to miss here. Reaching saturation doesn’t guarantee that each cycle deposits exactly one complete layer of atoms.

<figure><a href="/images/semiconductor-thin-films/ald-cycle.svg" style="display:block"><img src="/images/semiconductor-thin-films/ald-cycle.svg" width="760" height="352" alt="Two precursor pulses and two purges in one ALD cycle" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 6</strong>　Follow steps 1 through 4. Gold marks sites occupied by A. Blue shows the surface after reaction with B. Argon purges the chamber in this example. The dots represent sites, not a complete atomic layer per cycle. <a href="/images/semiconductor-thin-films/source-p20.png" hreflang="zh">Original diagram (Chinese)</a></figcaption></figure>

Consider [alumina grown from trimethylaluminum and water](https://web.mit.edu/scholvin/www/mq753/Documents/SOP.ALD-EML.pdf#page=6). Trimethylaluminum reacts with surface hydroxyl groups, releasing methane and leaving aluminum species bearing methyl groups. After a purge, water reacts with the surface methyl groups, releasing more methane and regenerating hydroxyl groups. Purging removes excess vapor and by-products while leaving the chemisorbed species in place.

In steady growth the added thickness is approximately the cycle count times the growth per cycle (GPC). As an illustration, at 0.1 nm per cycle, adding 5 nm takes 50 cycles. At two seconds each, exposure and purge alone take 100 seconds. On another starting surface the first few cycles may still be forming nuclei, so the multiplication can fail.

## 05 Following a wafer through the process

<div id="which-chambers-does-a-wafer-pass-through-before-tungsten-deposition" aria-hidden="true"></div>

### 5.1 Tungsten contacts from loading through preclean and lining

Follow a wafer whose contact holes have been etched, stripped of resist and cleaned. Start by checking the opening, the depth and whether the etch reached the intended surface. An insulating etch residue left at the bottom can block current even in a completely filled plug.

In one traditional tungsten plug process, sputtering tools handle the preclean and the Ti and TiN liners. A CVD chamber then supplies tungsten. To preserve the freshly cleaned surface, these modules can share a vacuum transfer chamber in a cluster tool.

The wafer first enters a sputter etch chamber. The RF power supply connects to the wafer side, and ions bombard the bottom of the hole, removing the native oxide from the surface of the diffusion region in the silicon and lowering the contact resistance. This step is called reverse sputtering. The wafer then passes through two sputtering chambers in turn, first for Ti and then for TiN. Finally, it goes into the W-CVD chamber for tungsten deposition. All these transfers take place under vacuum, so the freshly cleaned surface never has to see air again between steps.

<figure><a href="/images/semiconductor-thin-films/handoff.svg" style="display:block"><img src="/images/semiconductor-thin-films/handoff.svg" width="760" height="385" alt="Load lock and four process chambers around a vacuum transfer chamber, followed by separate CMP" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 7</strong>　Follow the numbers. The wafer enters and exits through a load lock. A central robot serves separate modules for the Ar⁺ clean, Ti, TiN and W. CMP on the right is a separate tool.</figcaption></figure>

<div id="the-seam-down-the-middle-of-a-tungsten-plug" aria-hidden="true"></div>

### 5.2 Nucleation, tungsten fill and the deposition endpoint

In one conventional single-wafer, cold-wall CVD process, silane first reduces tungsten hexafluoride (WF₆) to form a thin tungsten nucleation layer on the liner. Hydrogen then reduces WF₆ to grow the bulk of the tungsten. The mouth, walls, bottom and field all receive metal.

During tungsten deposition, the precursor gas can sometimes slip around the wafer edge and reach the backside. Tungsten doesn’t adhere well there. Particles that flake off can hurt yield and may even hitch a ride on the wafer carrier to other tools. To prevent this, the tool clamps a metal ring down around the wafer edge and blows an inert gas outward through the gap at the back of the wafer to keep the precursor out.

Suppose the tool ends deposition on a timer. First stop at several times on test wafers carrying the same patterns. Cross-section the hardest holes to fill and find the time that fills them with enough overburden for polishing. In production, shut off the reactants at the qualified time, purge and evacuate the chamber, then unload through the lock once pressure and temperature permit transfer. The timer tells us only that the programmed step has run its course.

### 5.3 Polishing, cross-sections and electrical acceptance

Chemical mechanical planarization (CMP) combines surface chemistry and mechanical polishing. It removes the excess tungsten and then the Ti/TiN on the field, exposing the dielectric. After cleaning and drying, check for residual metal and excessive recess at the plug top. A section through the center often shows a fine seam where the two growth fronts met. A void, by contrast, occupies a volume where metal is missing.

<figure><a href="/images/semiconductor-thin-films/tungsten-plug.svg" style="display:block"><img src="/images/semiconductor-thin-films/tungsten-plug.svg" width="760" height="296" alt="A blanket tungsten film and the plug left after polishing" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 8</strong>　The Ti/TiN liner is blue. Red marks the seams where tungsten growing from the walls and floor meets. Polishing removes the overburden but leaves the seams in the plug. <a href="/images/semiconductor-thin-films/source-p10.png" hreflang="zh">Original diagram (Chinese)</a></figcaption></figure>

For a planar film with a suitable optical model, [ellipsometry](https://nano.nau.edu/knowledge-base/techniques/spectroscopic-ellipsometry/) fits thickness to changes in the polarization of reflected light. A void buried under opaque tungsten is invisible to that measurement. During qualification or failure analysis, a focused ion beam can expose a chosen site on a sample for scanning electron microscopy of the bottom, walls and seam. [Tungsten cross-sections and polishing](https://web.stanford.edu/class/ee311/NOTES/Deposition_Planarization.pdf#page=26)

After surface inspection the wafer can move to first-level wiring. Once the test wiring exists, measure a [chain of contacts](https://fabweb.ece.illinois.edu/lab/devices/contacts.aspx) in series. An open circuit or unusually high resistance flags a problem. The total also includes the connecting segments, so one number cannot locate a void in a particular plug. A four-terminal Kelvin structure isolates a contact more closely. Cross-sections help narrow down the cause.

<div id="why-etch-trenches-before-filling-them-with-copper" aria-hidden="true"></div>

### 5.4 Dual damascene and electrochemical deposition of copper

To make aluminum wiring, we start with a blanket layer of aluminum, cover the lines we want to keep with photoresist, and etch away the aluminum around them. The narrower the lines, the higher their resistance and the longer it takes a signal to travel along the interconnects. Switching to copper, a better conductor, lowers the resistance but poses a processing problem. It’s hard to dry-etch copper into fine lines the way we can with aluminum.

So the etch step moved up in the sequence. First we etch trenches for the lines and vias between wiring levels into the insulating film. Then we deposit a barrier layer and sputter on a copper seed layer a few tens of nanometers thick. That thin film of copper provides electrical continuity across the surfaces to be plated. Hook it up to a power supply and we can build up the copper in a plating bath containing copper sulfate and additives. Electrolytic plating is faster than electroless plating, which makes it a good choice for filling trenches and vias.

In a fountain plating tool, the wafer serves as the cathode. It sits over the mouth of a cup and rotates slowly with the surface to be plated facing down. A mesh anode sits at the bottom of the cup, and the plating solution jets upward toward the wafer. The current, the concentration of the solution, and its temperature all affect how fast the copper grows. Once the rate is steady, we can control the thickness by timing the plating step.

<figure><a href="/images/semiconductor-thin-films/ec-cell.svg" style="display:block"><img src="/images/semiconductor-thin-films/ec-cell.svg" width="760" height="392" alt="Face-down plating cell with cathode, copper anode, contacts and electrolyte flow" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 9</strong>　In this example the copper anode is soluble. The blue lead reaches the seed layer at the rim, the red lead connects to the anode. Blue arrows show flow, brown arrows show copper ion transport. Membrane and external circulation are omitted. <a href="https://classone.com/wp-content/uploads/PAN100-ECD-Fundamentals-11.20.pdf#page=2" hreflang="en">ClassOne · Fig. 2</a></figcaption></figure>

At the cathode the reaction is Cu²⁺ + 2e⁻ → Cu. The bath supplies ions, while the power supply delivers electrons through the rim contacts and seed layer. If a break on the wall leaves a patch of seed electrically isolated, plating there stalls even when electrolyte reaches it.

A wafer goes into the tool dry and has to come out dry for the next process step. To achieve this “dry-in, dry-out” operation, the tool needs rinsing and drying chambers alongside the plating cell. The spent plating solution is collected separately and can go through a recovery process such as distillation. The remaining wastewater then goes to the fab’s wastewater treatment facility.

The final step is CMP. Once we’ve polished down to the insulating film, the copper left in the trenches forms the horizontal lines, and the copper in the vias forms the vertical plugs. Forming both in a single copper fill step is what we call the dual damascene process.

<figure><a href="/images/semiconductor-thin-films/dual-damascene.svg" style="display:block"><img src="/images/semiconductor-thin-films/dual-damascene.svg" width="760" height="285" alt="Etch, copper fill and polishing in dual damascene" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 10</strong>　The trench and via are etched first, then lined, seeded and electroplated. Polishing down to the dashed line leaves the horizontal wire and vertical via connected.</figcaption></figure>

## 06 How film processes evolved

### 6.1 Why larger wafers favored vertical furnaces

In [wet thermal oxidation](https://www.utep.edu/engineering/nanomil/processes/oxidation_basics.html), burning hydrogen in oxygen can supply the steam. It diffuses through the existing oxide to react at the silicon interface. The overall reaction is Si + 2H₂O → SiO₂ + 2H₂. Larger wafers left the chemistry unchanged but forced a rethink of loading.

Conventional thermal oxidation works at atmospheric pressure, so there’s no need for vacuum equipment. For very thick oxides, fabs sometimes use high-pressure furnaces. A typical furnace load consists of 50 to 100 wafers lined up in a single quartz boat.

In the early days, wafers were small, and an operator would slide the quartz boat into one end of a horizontal furnace. By the time 200 mm wafers were coming into widespread use, a horizontal furnace tube and its loading mechanism took up a long stretch of floor space. Loading and unloading were also awkward to automate. In a vertical furnace, the tube stands upright and the quartz boat moves in and out automatically on a lift at the bottom. That saves floor space, but you need plenty of clearance overhead. Some fabs have to check the height of their vertical furnaces before they can decide how high to make the cleanroom ceiling.

<div id="depositing-an-insulating-film-over-aluminum-lines" aria-hidden="true"></div>

### 6.2 Low-temperature and plasma-assisted deposition over aluminum

In some conventional processes, temperatures of 550–800 °C work well for depositing relatively dense silicon oxide films by low-pressure CVD. Common reactants include dichlorosilane (SiH₂Cl₂) and nitrous oxide (N₂O). Once the aluminum wiring is in place, we often have to keep subsequent deposition temperatures below 450 °C. At that point we can use silane (SiH₄) and oxygen (O₂) to deposit low-temperature silicon oxide at atmospheric pressure.

Once the aluminum lines are in place, the chip still needs a silicon nitride passivation film over its surface to protect the devices and wiring underneath. The silicon nitride process we looked at earlier runs at 700–800 °C, more than aluminum wiring can take. If we turn the temperature down to around 400 °C in atmospheric-pressure thermal CVD, it’s hard to get silane and ammonia to react sufficiently on heat alone to produce a hydrogenated silicon nitride film suitable for passivation.

In the 1980s, despite concerns that plasma might damage devices, plasma-enhanced chemical vapor deposition (PE-CVD) gradually came into use for this step. A typical tool uses a 13.56 MHz RF power supply to generate the plasma. Electrons pick up energy from the electric field and collide with silane and ammonia molecules, breaking them down into highly reactive radicals. That way, the wafer itself doesn’t have to get nearly as hot.

In a typical capacitively coupled parallel-plate tool, a gas distribution showerhead with many small holes sits above the wafer, and a pedestal supports it from below. One early anode-coupled configuration used the showerhead as the cathode and the pedestal as the anode. Tools of this type later came into use for depositing films with a low dielectric constant (low-k) as well.

These temperatures apply to the materials and reactions above. Before metallization a hot-wall furnace can still be attractive for its batch capacity. Over aluminum, the thermal budget saved by using a plasma may come at the cost of extra damage checks.

### 6.3 Metal films from evaporation and sputtering to blanket tungsten

For tungsten, we can use tungsten hexafluoride as a gaseous starting material. For many metals, though, it’s hard to find a suitable precursor. We need a material that’s easy to deliver to the reaction chamber and will decompose or react within the allowed temperature range to leave behind the metal we want. In the past, fabs often used physical vapor deposition (PVD) for metal wiring. Sputtering was the most common PVD method.

In the days of 3-inch and 4-inch wafers, fabs used both thermal evaporation and electron-beam evaporation. Thermal evaporation had trouble with metals that melt at high temperatures. The evaporation source also approximates a point source, so the larger the wafer diameter, the harder it is to deliver the same amount of metal to the center and the edge. For multilevel metallization on large wafers, fabs later turned mostly to single-wafer sputtering tools, where several sputtering chambers can share one transfer system.

In the mid-1980s, as transistors got smaller and smaller, the resistance of polysilicon gates gradually became a problem. One early use of metal CVD was to deposit a layer of tungsten silicide (WSi₂) on top of the polysilicon to form a two-layer gate with lower resistance. You can see another use for tungsten if you cut through a chip.

In the 1990s, engineers tried selective deposition, growing tungsten only inside the contact holes. That way, the wafer surface would still be clean when the holes were full. The difficulty in volume production was maintaining that selectivity on every single wafer.

Blanket tungsten deposition, which became widely used, moved part of the challenge to the next operation. The process allowed tungsten to grow on the field and used W-CMP to remove it. The dielectric no longer had to remain free of tungsten until every contact was full. The cost was extra metal to deposit and remove, plus the need to control recess during polishing.

<div id="applying-a-dielectric-film-the-same-way-we-apply-photoresist" aria-hidden="true"></div>

### 6.4 Spin coating and scanning dispensers

Besides electroplating, there’s another common way to form a film from a liquid in a wafer fab. Dissolve a dielectric material in an organic solvent and we can coat a wafer with it just as we would with photoresist. First, a vacuum chuck holds the wafer in place. We dispense the coating solution onto the center and spin the wafer at high speed. The liquid spreads outward, leaving a thin layer behind. We then heat the wafer to 300–400 °C to drive off the solvent and cure the film. This is the spin-on dielectric (SOD) process. We can use it to make silicon oxide films as well as low-k and ultralow-k (ULK) films.

Spin coaters are simple in design and relatively inexpensive. Which materials we can use depends on whether we can formulate a suitable coating solution. Some spin-on films are also less stable than thermal oxides or films grown by thermal CVD.

During spin coating, most of the liquid eventually flies off the wafer. Yet a ring of liquid tends to collect right on the slightly rough bevel around the wafer edge, and some of it can even creep around to the backside. That’s why you’ll often see two sets of rinse nozzles on a spin coater, one aimed at the edge and the other at the backside.

Coating solutions are expensive, so it’s a shame to lose so much of the liquid off the edge. A scan coater sweeps several nozzles across the wafer, dispensing the solution as they go. That saves quite a bit of liquid. The catch is that the high-speed rotation of a spin coater also helped rinse the wafer edge and backside. With a scan coater, we have to find another way to do that.

<div id="iii-thin-films-under-the-gate-and-stress-in-the-channel" aria-hidden="true"></div>

<div id="why-make-the-gate-insulator-thicker-again" aria-hidden="true"></div>

### 6.5 From silicon dioxide to high-k gate dielectrics

As we saw earlier, a layer of silicon dioxide separated the gate from the channel in early transistors. The gate controlled the charge in the channel through this film. As transistors shrank, the gate got shorter, too. To keep the channel under the gate’s control, engineers made the silicon dioxide film thinner and thinner. Once the film got thin enough, electrons could cross the insulator by quantum tunneling, and gate leakage rose sharply.

It’s easier to see what goes into the choice of material if we think of the gate and the channel as the two plates of a capacitor. For a given plate area, the thinner the insulating film, the greater the capacitance. There’s another way to increase capacitance, too. We can switch to a material with a higher dielectric constant.

Silicon dioxide (SiO₂) has a relative permittivity k of about 4. Switch to a material with a high dielectric constant (high-k), say one with a k greater than 10, and we can make the film thicker for the same capacitance. Electrons then have a harder time tunneling through.

When many high-k materials come into direct contact with single-crystal silicon, though, the interface is less stable than the one between SiO₂ and silicon. In practice, engineers often leave a very thin layer of SiO₂ on the silicon surface and grow the high-k film on top. HfSiO(N)/SiO₂ and HfAlO(N)/SiO₂ are two examples of such stacks.

The entire gate dielectric is only a few nanometers thick, and even that has to be divided into several layers of different materials. A small error in the thickness of just one layer can affect device performance. This is where atomic layer deposition (ALD), a technique that dates back to the 1970s, comes in handy.

Each small increment of film takes two reactant pulses and two purges, so growing a thick film takes quite a while. ALD makes economic sense for very thin films with tight thickness tolerances, such as high-k gate dielectrics. To boost throughput, some semi-batch systems process 6 wafers at a time, each 300 mm in diameter. Researchers are also exploring ALD for the ferromagnetic layers in magnetoresistive random-access memory (MRAM) and the ferroelectric layers in ferroelectric random-access memory (FeRAM).

<div id="growing-silicon-germanium-in-the-source-and-drain" aria-hidden="true"></div>

### 6.6 Silicon-germanium epitaxy and channel strain

One way to get carriers through the channel faster is to shorten the channel. Another is to get the carriers to move faster in the same electric field. Changing the spacing of the silicon crystal lattice can change carrier mobility. One tool often used to make strained-silicon transistors has been around for a long time. It’s called an epitaxial reactor (Epi).

Grow another layer of silicon on single-crystal silicon and the incoming atoms line up with the lattice underneath, extending the single crystal. This is called homoepitaxy. In the early days of bipolar transistors, a silicon epitaxial layer helped lower collector resistance. Early CMOS processes also used it to suppress latch-up, reducing the risk of an unintended conduction path forming inside the device.

Some silicon epitaxy processes run at temperatures above 1,000 °C. In the days of small wafers, some batch epitaxial reactors used a bell jar with a rotating platter. Others were cylindrical. Many used induction coils for heating. Once 200 mm and 300 mm wafers became widespread, the more common design processed one wafer at a time, using high-power lamps to heat it through the quartz chamber walls.

To make strained silicon, we can switch the epitaxial layer to silicon germanium (SiGe), which has a larger lattice spacing than silicon. Growing one material on a crystal of another, following the underlying lattice, is called heteroepitaxy.

Take a pMOS transistor. We etch a recess in each of the source and drain regions on either side of the channel, then grow SiGe epitaxially in the recesses. At its natural lattice spacing, the SiGe would take up more room. With the surrounding silicon crystal constraining the SiGe on both sides, the silicon channel in between gets squeezed. This compressive stress changes the lattice spacing in the channel and helps increase hole mobility. For an nMOS transistor, the usual approach is to apply tensile stress to increase electron mobility.

<figure><a href="/images/semiconductor-thin-films/sige-channel.svg" style="display:block"><img src="/images/semiconductor-thin-films/sige-channel.svg" width="760" height="304" alt="Compressive strain from SiGe in a pMOS transistor" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 11</strong>　SiGe in the source S and drain D compresses the silicon channel beneath the gate G. The red arrows show the direction of compression.</figcaption></figure>

Stress can also come from above. Deposit a silicon nitride (Si₃N₄) film with built-in stress over the channel and the silicon underneath feels that stress, too. Earlier, we saw silicon nitride protecting aluminum wiring. Here we’re putting its mechanical properties to work.

## 07 Diagnosing and correcting process failures

<div id="why-run-the-top-of-a-low-pressure-furnace-a-little-hotter" aria-hidden="true"></div>

### 7.1 Gas flow and temperature at the top of the boat

Return to the vertical low-pressure furnace. Plot the mean thickness of each wafer against its position in the boat. If the films get thinner toward the top, start by tracing the gas path upward from the inlet.

With that flow pattern, the bottom wafers get the fresh reactants first. As the gas travels up, the reactants are steadily consumed, so their concentration is lower by the time the gas reaches the top. If the temperature is uniform along the entire tube, the top few wafers in a batch tend to end up with thinner films than the ones at the bottom.

A cooler upper zone can produce the same curve. Check the temperature profile under load first. Then hold temperature, pressure and loading pattern fixed, vary the feed and compare the top-to-bottom thickness ratio. If the upper wafers catch up as feed increases, that supports depletion as a cause.

Zoned heating offers useful control only while the local growth rate still responds to temperature.

In practice, when we tune the furnace, we can set the upper heating zones a little hotter. There are fewer reactants at the top, but the reaction goes a bit faster. With the right temperature settings for each zone, we actually get more uniform film thickness across the batch.

<figure><a href="/images/semiconductor-thin-films/lp-cvd.svg" style="display:block"><img src="/images/semiconductor-thin-films/lp-cvd.svg" width="760" height="380" alt="Gas flow and temperature zones in a vertical low-pressure furnace" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 12</strong>　Gas rises inside the inner tube and returns between the two tubes. The precursor concentration drops from C₁ at the bottom to C₂ at the top. A higher temperature T₂ helps compensate. <a href="/images/semiconductor-thin-films/source-p9.png" hreflang="zh">Original diagram (Chinese)</a></figcaption></figure>

If extra heat barely changes thickness, return to mass transport. Try redistributing the feed or loading fewer wafers. A smaller load costs capacity and extra heat spends thermal budget. Recheck center-to-edge uniformity on each wafer as well as the spread between wafers.

<div id="can-sputtered-metal-reach-the-bottom-of-the-hole" aria-hidden="true"></div>

### 7.2 Thin bottoms from shadowing or inadequate exposure

Metal atoms leave the target in all directions. In a deep, narrow hole, most of the atoms coming in at an angle land around the opening or on the sidewalls. Very few make it to the bottom. One early approach was to put a honeycomb collimator between the target and the wafer to let through only particles traveling nearly perpendicular to the wafer. Over time, the metal it intercepted coated the inside of the little openings, narrowing them until the collimator had to be taken out frequently for cleaning or replacement.

In a sputtering setup known as Long Throw, we increase the distance between the target and the wafer. Imagine two atoms leaving the same spot on the target in slightly different directions. The farther they fly, the farther apart they land. Particles traveling at an angle are more likely to hit the chamber walls, so a larger fraction of those that reach the wafer arrive at nearly normal incidence.

<figure><a href="/images/semiconductor-thin-films/sputtering.svg" style="display:block"><img src="/images/semiconductor-thin-films/sputtering.svg" width="760" height="348" alt="Collimation and long-throw sputtering" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 13</strong>　A collimator intercepts oblique trajectories on the left. On the right, the target is farther from the wafer. The red paths reach the wafer. The dashed paths end at the collimator or the chamber wall.</figcaption></figure>

Compare holes of equal depth with different openings at the same field thickness. If a narrower angular distribution thickens the bottom while thinning the walls, better line of sight to the bottom has cost sidewall coverage. Also record how long it took to reach the same field thickness.

For ALD, keep temperature and cycle count fixed, ensure adequate purges and extend exposure to A or B separately. If one extension adds thickness only at the bottom, the field has saturated while the bottom still needs that reactant. If neither helps, check the first cycles on a planar witness sample with the same surface material for delayed nucleation.

This also explains why so much work goes into designing gas delivery nozzles for ALD tools. By the time the reaction is complete near the gas inlet, areas farther away and the bottoms of deep holes may still have seen too little reactant. Switch to the purge at that point and the film will come out thicker in some places than in others. Equipment makers use thermal fluid simulations to compare gas flow patterns for different nozzle designs. The aim is for the reaction to finish on every wafer in the batch before the gas pulse ends.

### 7.3 Why a sealed opening can hide a void

When two lines run very close together, there’s another catch to filling the narrow gap between them. The film grows along both sides of the gap. If it grows too fast at the opening, the two sides meet at the top first. From the surface, the gap looks completely filled. Cut through it and you’ll find a void inside.

Take a straight trench 20 nm wide. A thickness $t$ on each wall leaves $20\,\mathrm{nm}-2t$ open. When the mouth reaches 10 nm per side, a deeper section with just 5 nm per side still has a 10 nm gap. After closure, more time adds material outside. Even with perfectly uniform walls, two opposing fronts still meet along a plane.

One type of inductively coupled plasma CVD (ICP-CVD) tool trims the edges of the opening as it deposits the film. An RF coil wound around the outside of the chamber generates a high-density plasma that lets the dielectric deposit fairly quickly. A separate RF bias on the wafer pedestal directs ions at the wafer, shaving back some of the overhang on either side of the opening. Keeping the gap open a little longer gives the space below time to fill in completely.

Excessive ion bombardment removes useful film too. Compare net growth rate and damage to underlying layers along with the closure point as bias varies. Copper plating suggests another question. Can the bottom grow upward fast enough to reach the entrance before it seals?

### 7.4 How copper plating fills a trench from the bottom up

Suppressors and accelerators in the bath change local copper deposition rates. The aim is to slow growth at the mouth and walls relative to the bottom. To test that idea, stop identical patterned samples at several plating times and compare the position of the growth front.

<figure><a href="/images/semiconductor-thin-films/ec-fill.svg" style="display:block"><img src="/images/semiconductor-thin-films/ec-fill.svg" width="760" height="488" alt="Time sequence of pinch-off and bottom-up copper fill" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 14</strong>　Read each row from left to right. In A the mouth closes early, trapping the void outlined in red. In B the bottom rises first, leaving excess copper for polishing. Brown marks the seed, gold the plated copper and red arrows the growth direction. <a href="https://classone.com/wp-content/uploads/Technical-Sheet-Copper-Damascene.pdf#page=1" hreflang="en">ClassOne · SEM</a> · <a href="https://www.nist.gov/publications/curvature-enhanced-adsorbate-coverage-mechanism-bottom-superfilling-and-bump-control" hreflang="en">NIST · Cu</a></figcaption></figure>

If the same spot is bare from the first section onward, check seed continuity and wetting first. If copper initially covers every surface and the opening closes later, investigate additive action and current distribution. Compare the narrowest and widest features, the overburden and the [via-chain resistance](https://www.mdpi.com/2072-666X/11/1/32) after polishing and wiring.

<div id="the-cleaning-problem-in-atmospheric-pressure-cvd" aria-hidden="true"></div>

### 7.5 Wall deposits and cleaning intervals in atmospheric CVD

Atmospheric-pressure CVD (AP-CVD) uses heat to drive the reaction. It needs neither a vacuum pump nor an RF power supply, and the exhaust can go straight into the fab’s exhaust system. Back when fabs processed 125 mm (5-inch) wafers, one type of batch tool directed gas vertically toward the wafers. As wafers grew larger, horizontal single-wafer tools became common. The wafers lie flat on trays on a conveyor belt and pass under the gas distribution head one after another at a constant speed.

Once a wafer leaves the reaction zone, its film stops growing. The chamber walls, wafer carriers, and exhaust port stay right where they are, though, and a little more oxide can build up on them with every wafer that goes by. After a while, all these parts need cleaning.

These atmospheric-pressure tools have no means of drawing a vacuum or generating a plasma, so it’s hard to use a plasma to etch away the buildup in place. In the past, that often meant shutting down the tool and taking the parts out for cleaning. Equipment designed specifically to remove oxide with hydrogen fluoride (HF) vapor also found a use in this maintenance step.

If particle counts climb with wafers processed since cleaning and drop after a clean, move the next clean forward and see whether the pattern repeats. Spikes tied to one carrier point to the carrier itself. Cleaning too often costs tool time. Waiting too long risks flakes on the wafer.

<div id="iv-stacking-transistors-and-packing-metal-lines-closer-together" aria-hidden="true"></div>

## 08 Research frontiers and open questions

### 8.1 The extra surfaces a gate-all-around stack must cover

In a fin field-effect transistor (FinFET), the silicon channel stands upright like a narrow fin, and the gate wraps around the top and both sides. In a gate-all-around (GAA) nanosheet transistor, the channel takes the form of several thin sheets stacked one above another. The gate has to reach into the gaps between sheets to wrap all the way around each one. The gate dielectric and metal gate that we used to form on the surface of a silicon wafer now have to cover even the undersides of the suspended sheets.

<figure><a href="/images/semiconductor-thin-films/gaa-wrap.svg" style="display:block"><img src="/images/semiconductor-thin-films/gaa-wrap.svg" width="760" height="330" alt="A three-sided fin gate compared with gates surrounding stacked sheets" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 15</strong>　Looking along the channel, gold is the gate metal G, dark blue the gate dielectric and hatching the silicon. On the right, the underside of each sheet also needs dielectric followed by metal. <a href="https://www.imec-int.com/en/imec-magazine/imec-magazine-december-2019/scaling-cmos-beyond-finfets-from-nanosheets-and-forksheets-to-cfets" hreflang="en">imec · FinFET / GAA</a></figcaption></figure>

GAA nanosheets began to enter volume production with the 2 nm and Intel 18A generation of processes. Intel 18A also uses a backside power delivery technology called PowerVia, which moves some of the power lines to the back of the wafer to free up room for signal lines on the front.

If we stack the nMOS and pMOS transistors, too, where do we bring out the contacts to the lower transistor? And how do we tune the gates of the two transistors independently? Several experiments reported in 2025–2026 by Belgium’s Interuniversity Microelectronics Centre (imec) help illustrate both problems.

<div id="from-nanosheets-to-vertically-stacked-transistors" aria-hidden="true"></div>

### 8.2 Cell layouts with outer-wall forksheets and CFETs

Look down on a pair of transistors in a CMOS circuit. With the nMOS and pMOS transistors side by side, the height of the standard cell has to allow for the gap between them. To fit more standard cells into the same area, we can narrow that gap or move one transistor on top of the other.

On [imec’s 2026 logic roadmap](https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell), A14 appears at 2028 and retains GAA nanosheets. The contacted gate pitch (CPP) is 45 nm and the cell height about 115 nm, or 5.5 routing tracks. A14 and A10 are node names. The layout tells us which physical dimensions actually shrink.

In the [outer-wall forksheet](https://www.imec-int.com/en/articles/outer-wall-forksheet-bridge-nanosheet-and-cfet-device-architectures-logic-technology) presented by imec at VLSI 2025, the dielectric wall sits at the boundary between neighboring cells. This reduces p-to-p and n-to-n spacing. The wall is made after source/drain epitaxy. Until then, a continuous silicon spine under the reserved space provides a seed for silicon-germanium growth, allowing the source and drain to strain the channel.

Another arrangement is the complementary field-effect transistor (CFET). The nMOS and pMOS transistors sit one above the other, so much of their area overlaps when viewed from above. The lateral gap that used to separate them no longer takes up any of the standard cell height.

Along the [CFET branch of the chart](https://drupal.imec-int.com/sites/default/files/2026-08/Figure%201%20-%20imec%20roadmap.jpg), the A7 target around 2033 is a cell about 80 nm high, or 4.5 tracks. At A3 around 2038, the projected height falls to about 50 nm, or three tracks. Those are research targets. The currents and resistances below come from test devices.

<div id="backside-contacts-for-the-bottom-transistor" aria-hidden="true"></div>

### 8.3 Lower-tier epitaxy and backside contacts in a CFET

The most direct way to make connections to a pair of stacked transistors is to etch holes from the front of the wafer. To reach the bottom transistor, a hole has to run all the way down alongside the top device. The deeper the hole, the harder it is to control the resistance of the metal contact. We also have to make room for it between the top transistor’s source and drain regions and the frontside wiring. Here’s one advantage of a backside power delivery network (BSPDN) for CFETs. Once we flip the wafer over, we have a much shorter path from the back to the source or drain of the bottom transistor.

How large a backside contact we can make, though, depends on an epitaxy step that takes place before we flip the wafer.

Take a monolithic CFET with a pMOS transistor on the bottom. Forming its source and drain calls for epitaxial growth of boron-doped silicon germanium (SiGe:B). If we plan to wait until we’ve flipped the wafer to form the backside dielectric isolation (BDI) layer, the silicon substrate underneath is still exposed when we grow the SiGe. Both the channel ends and the substrate are single-crystal silicon, so crystal growth can start in both places. As the SiGe grows out from the channel ends, it also grows up from the substrate.

The amount of SiGe that grows up from the substrate varies, and it takes up the very space we’ll need for the contact metal. By the time we flip the wafer, it’s too late for the isolation layer to help.

At the 2026 VLSI Symposium and in a technical report that September, imec described a way to form the backside dielectric isolation layer ahead of time from the front of the wafer (Frontside-formed BDI). At the outset, when alternating layers of silicon and silicon germanium are grown to form the Si/SiGe superlattice, the process adds an extra SiGe layer with a higher germanium content. This layer holds the space only temporarily and will be removed later, hence the name “sacrificial layer.”

The original process already has a step that forms a middle dielectric isolation (MDI) layer between the upper and lower gates. During that step, we can also selectively remove the germanium-rich SiGe layer and fill the space it leaves with an insulating dielectric. This lets us use the equipment already in place. By the time we grow the bottom source and drain epitaxially, the silicon underneath is covered. The SiGe grows only where we want it, from the ends of the channel.

An additional isolation step follows on the backside. Imec also refined wafer bonding, thinning and the backside contact etch. Compared with the conventional scheme, bottom pFET access resistance fell from 1,753 to 378 Ω·μm and drive current was about five times as high. Bottom pFET survival rose from 45% to 85% relative to previously reported results. The figures reflect changes across the integration sequence.

<figure><a href="/images/semiconductor-thin-films/cfet-bdi.svg" style="display:block"><img src="/images/semiconductor-thin-films/cfet-bdi.svg" width="760" height="324" alt="Where SiGe:B can nucleate during bottom pFET source/drain epitaxy" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 16</strong>　In A the exposed substrate also seeds growth. In B the blue dielectric formed from the front blocks growth from below. The report calls the quantity that fell from 1,753 to 378 Ω·μm the access resistance. <a href="https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell" hreflang="en">imec · VLSI 2026</a></figcaption></figure>

<div id="tuning-the-threshold-voltage-in-a-narrow-gap-between-nanosheets" aria-hidden="true"></div>

### 8.4 Gate dielectric deposition order and threshold voltage

On the same chip, some circuits need to switch as fast as possible, while for others the bigger concern is how much current leaks through in the off state. Designers need transistors with several different threshold voltages (Vₜ). In the past, engineers often varied the type and thickness of the work function metal in the gate to set the gate voltage at which a transistor begins to conduct.

Today, the gap between two adjacent suspended silicon nanosheets is just over 10 nm wide. Both surfaces facing the gap first need a coating of gate dielectric. Add several layers of metal of different thicknesses, and there’s very little room left for the subsequent fill.

Another approach is to use ALD to deposit an extremely thin film of a material such as lanthanum oxide. The lanthanum (La) forms electric dipoles near the interface between SiO₂ and hafnium dioxide (HfO₂). A slight separation of positive and negative charges here changes the electric potential on either side of the interface, which in turn adjusts the threshold voltage. To make devices with multiple threshold voltages (Multi-Vₜ) this way, we also have to decide at what point in the growth of the gate dielectric to introduce the lanthanum-containing material.

If we leave it until the end (Dipole-last), we first grow the HfO₂, then deposit the lanthanum-containing material on top and use high temperatures to drive the lanthanum down close to the interface. This extra heating step may exceed the thermal budget of the bottom transistor, which is already in place. If we introduce the material at the very beginning (Dipole-first), the thin interfacial layer is vulnerable to damage when we later pattern and etch different regions.

At VLSI 2026 imec reported a dipole-middle sequence. Grow a thin first layer of HfO₂, deposit lanthanum oxide and apply a mild anneal. Remove unreacted shifter material, complete the HfO₂ and anneal again. The first layer protects the interface during patterning while keeping the diffusion distance short.

<figure><a href="/images/semiconductor-thin-films/dipole.svg" style="display:block"><img src="/images/semiconductor-thin-films/dipole.svg" width="760" height="304" alt="Dielectric thickness at the moment lanthanum oxide is deposited in three dipole schemes" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 17</strong>　Each panel stops just after lanthanum oxide deposition in gold, before annealing. A starts on SiO₂, B on a thin first layer of HfO₂ and C on the full HfO₂ film. <a href="https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell" hreflang="en">imec · Fig. 5</a></figcaption></figure>

<div id="ruthenium-interconnects-at-a-16-nm-pitch" aria-hidden="true"></div>

### 8.5 Semi-damascene ruthenium wiring at 16 nm pitch

Remember the thin barrier layer we came across earlier in copper wiring? Copper readily diffuses into the surrounding dielectric, so before we fill a trench with copper, we have to line the bottom and both sidewalls with this film. Sketch the trench on paper and draw a line down each side. It’s easy to see the problem we run into as the wires get narrower. We can halve the width of the trench, but it’s much harder to halve the thickness of those two lines.

When the local interconnect layers closest to the transistors reach metal pitches of 18 nm, 16 nm, or even less, the barrier takes up nearly half the cross-sectional area of the trench in some designs. The copper line that fits in the remaining space is already narrower than the mean free path of an electron. Electrons scatter more often at the surface of the wire and at grain boundaries, raising the resistivity of the copper itself.

To compare two metals at this point, we need to ask two questions. For the same trench width, how much cross-sectional area does each leave available to carry current? And what is the resistivity of each metal once we make it into a narrow wire? One alternative imec is studying is ruthenium (Ru). Ruthenium is slow to diffuse into the surrounding dielectric, so in some designs we can dispense with the barrier. At very small line widths, a ruthenium wire can end up with a lower resistance than a copper one.

Switching to ruthenium also lets us change the order in which we make the wires. Because we can dry-etch ruthenium directly, we can form the upper lines the way we used to make aluminum wiring. We still have to fill the vias underneath. Semi-damascene is the name for this combination.

First, deposit metal into the vias. Once they’re full, keep depositing until a continuous layer of ruthenium of sufficient thickness covers the surface. Next, etch that layer directly into tall, narrow lines. Only then do we fill the spaces between them with an insulating dielectric. Air-gap designs deliberately leave pockets of air between the lines to reduce parasitic capacitance.

<figure><a href="/images/semiconductor-thin-films/ru-flow.svg" style="display:block"><img src="/images/semiconductor-thin-films/ru-flow.svg" width="760" height="300" alt="Via fill, Ru line etch and two options for insulation" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 18</strong>　1 Deposit Ru in dark blue beyond the top of the vias. 2 Etch the lines under a gold hard mask. Finish with solid dielectric (3A) or sealed air gaps (3B). The blue strip below is the lower wire. <a href="https://www.imec-int.com/en/articles/semi-damascene-metallization-inflection-point-back-end-line-processing" hreflang="en">imec · Fig. 1</a></figcaption></figure>

In cross section, these air gaps look a bit like the voids we tried to avoid earlier when depositing insulating films. When a gap accidentally pinches off during filling, it’s hard to control where a void will form or how big it will be. To use air gaps for insulation, we have to specify their location and size at the design stage.

The estimated cost of this process is close to that of conventional copper dual damascene. It also lets us form a fully self-aligned via (FSAV). After gap fill, we take advantage of differences in how the materials respond to etching to remove the silicon nitride selectively, then apply a controlled amount of overetch to the ruthenium. The edges of the metal lines above and below now help define where the via goes. Even if the patterns on the two layers are slightly misaligned during extreme ultraviolet (EUV) lithography, the via is less likely to touch a neighboring line and cause a short.

At the 2025 International Interconnect Technology Conference (IITC), imec reported a series of experiments on ruthenium interconnects. The researchers used pattern inversion, adjusted the SiO₂ gap-fill process, and changed the ruthenium etch sequence to reduce oxidation of the silicon nitride (SiN) hard mask and prevent metal bridges from forming between adjacent lines. The resulting ruthenium lines had a pitch of 16 nm and an average resistance per unit length of 656 Ω/μm. That 16 nm is the distance from the center of one line to the center of the next.

<figure><a href="/images/semiconductor-thin-films/ru-pitch.svg" style="display:block"><img src="/images/semiconductor-thin-films/ru-pitch.svg" width="760" height="296" alt="Center-to-center pitch of adjacent ruthenium lines" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Fig. 19</strong>　The 16 nm pitch runs from the center of one ruthenium line to the center of the next. It includes both a line width and a gap. <a href="https://www.imec-int.com/en/press/imec-demonstrates-16nm-pitch-ru-lines-record-low-resistance-obtained-using-semi-damascene" hreflang="en">imec · IITC 2025</a></figcaption></figure>

In March 2026, imec took delivery of ASML’s [EXE:5200](https://www.imec-int.com/en/press/imec-receives-worlds-most-advanced-high-na-euv-system) high-numerical-aperture extreme ultraviolet (High-NA EUV) lithography system. When we use it to study wiring at even tighter pitches, several questions remain after lithography. Can we etch tall, narrow ruthenium lines cleanly and uniformly? Can we deposit ruthenium consistently without a barrier? Once we’ve filled the gaps, will neighboring lines stay reliably insulated from one another?

<div id="what-happens-as-the-silicon-channel-gets-even-thinner" aria-hidden="true"></div>

### 8.6 Material constraints in two-dimensional channels and stacked systems

Look farther out along imec’s roadmap to nodes such as [A2](https://www.imec-int.com/en/articles/introducing-2d-material-based-devices-logic-scaling-roadmap), and researchers are considering devices with channel lengths under 10 nm. It’s worth keeping two dimensions straight here. We measure channel length in the direction from source to drain and channel thickness perpendicular to the surface of the nanosheet. For the gate to keep a shorter channel under control, we often have to make the nanosheet thinner, too.

Once the silicon channel is less than 10 nm thick, thinning it further can bring a marked drop in carrier mobility and on-current. That’s why two-dimensional semiconductors, which are only a few atoms thick to begin with, have emerged as candidates. One family imec is studying is the transition metal dichalcogenides (MX₂). For example, molybdenum disulfide (MoS₂) could serve as the n-type channel and tungsten diselenide (WSe₂) as the p-type channel.

Even the doping step poses a challenge when we try to turn a film like this into a working transistor. In silicon devices, ion implantation is a common way to introduce dopants at a specified depth to adjust the threshold voltage and lower resistance. A two-dimensional material is only a few atoms thick in all. If incoming ions knock atoms out of the lattice, the defects they leave behind can seriously impede charge transport. Researchers are studying both electrostatic doping and surface doping. How to control the effects of doping consistently in volume production remains an open question.

Making contact with metal electrodes is difficult, too. Electrons entering a semiconductor from a metal may encounter a Schottky barrier at the contact. In silicon, we can combine heavy doping of the contact region with a metal silicide to lower contact resistance. It’s hard to apply the same recipe to a material just a few atomic layers thick, and source and drain contact resistances tend to run high.

Another advantage of silicon is that the same material works for both nMOS and pMOS. Among the two-dimensional candidates available today, a material that’s good at transporting electrons may be less suited to transporting holes. If we use the molybdenum and tungsten compounds mentioned above, we’ll have to grow two different semiconductors in the same CFET stack. The first material will have to withstand the temperature and reactants we use to grow the second.

One idea is to start with two-dimensional materials in planar devices with less demanding performance requirements. That would give us experience with film formation and contact processes and let products that enter production early absorb some of the R&D costs.

The [CMOS 2.0](https://www.imec-int.com/en/articles/cmos-20-revolution) approach that imec discusses in its 2026 roadmap considers process choices across an entire system on a chip (SoC). Different blocks on a chip have different requirements for device speed, wiring density, and cost. We can divide the chip into tiers by function, choose a suitable device architecture and film formation process for each tier, then connect the finished tiers with high-density three-dimensional interconnects. That way, only the parts that really benefit from scaling need the most expensive advanced processes.

### 8.7 The next trade-off between temperature, depth and throughput

To coat the lowest slit in a stacked device, I would plot local growth per cycle against exposure time at three sites on one graph. The sites are the field, the entrance and the far end. Where each curve levels off tells us how long a cycle must allow for that exposure. I would then compare leakage and threshold voltage of the lower transistor before and after processing to see whether it tolerates the time at temperature.

If the deepest site is slow to saturate, try changing the nozzle and flow path and compare accepted wafers per hour. For selective deposition there is another clock. At what cycle do the first nuclei appear on the neighboring material? If they arrive before the target film is thick enough, the available window for selectivity has already closed.

When we grow a thermal oxide, we leave the silicon surface exposed in the furnace so the oxidant can react with it. By the time we get to CFETs, even deciding which tiny patch of silicon to leave exposed means thinking several process steps ahead. When we grow the bottom source and drain, the silicon at the channel ends has to be exposed, but the silicon substrate right next to it needs a coating of insulating film beforehand. How much room we’ll have for the backside metal contact once we flip the wafer over is already determined when we grow the silicon germanium on the front.

<p style="font-size:.87em;color:var(--text);border-top:1px solid var(--rule);padding-top:1em">Figures 6, 8, 11, 12 and 13 draw on diagrams from iFrog Technology’s article on semiconductor film deposition equipment (October 11, 2024). The original illustrations for figures 6, 8 and 12 appear on pages 20, 10 and 9.</p>
