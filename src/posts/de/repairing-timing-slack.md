---
title: "Negativen Timing-Slack beheben"
description: "Eine Hold-Verletzung von −0.119 ns bei PPE-1 V9.2 führte mich von einem einzelnen Bit im Zeitdiagramm bis zu den acht Transistoren einer Verzögerungszelle. Dann entdeckte ich im Layout eine zweite Zelle."
date: 2026-12-18
category: Physikalischer Entwurf
tags: [OpenROAD]
draft: false
---

Nach der Taktbaumsynthese für PPE-1 V9.2 hatte der Pfad von `old1` zu `old2` einen **Hold-Slack von −0.119 ns**.

Ich kopierte mir die Zeilen heraus, die mir keine Ruhe ließen. Was `VIOLATED` bedeutete, war mir klar. Aber wie konnten meiner Schaltung 0.119 ns fehlen, wenn in der Simulation jedes Bit genau da war, wo ich es erwartet hatte?

```text
Startpoint: _56079_
Endpoint:   _56075_
Path Type:  min

 0.594892   data arrival time
 0.713850   data required time
-0.118958   slack (VIOLATED)
```

Ich fragte einen KI-Assistenten, ob sich das Problem mit einem Puffer beheben ließe. Als wir die Leitung in OpenROAD gefunden hatten, hatte ich schon die nächste Frage. Nach dem Einfügen der ersten Zelle stand im Bericht bereits `MET`. Warum waren es im fertigen Layout dann zwei?

OpenROAD hatte beide Zellen automatisch eingefügt. Der Assistent und ich gingen die gespeicherten Zwischenstände noch einmal durch. Wir prüften das Timing vor und nach jeder Korrektur und wiederholten eine davon mit einer einzigen geänderten Einstellung. Um zu sehen, was wir da eigentlich retten wollten, bleib im Zeitdiagramm bei **50 ns** stehen.

## Warum soll sich old2 eine 1 merken, die schon vor 10 ns verschwunden ist?

Mein [Eingangsfilter](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/ppe_sample_filter.v#L12-L29) sitzt direkt hinter dem Eingangssynchronisierer. Bei eingeschaltetem Filter gilt der Pegel erst nach vier aufeinanderfolgenden High-Werten als High und nach vier aufeinanderfolgenden Low-Werten als Low. Stimmen die Abtastwerte nicht überein, bleibt es bei der letzten Entscheidung. Deshalb braucht der Filter neben dem aktuellen Wert von `sampled` auch die drei vorherigen Abtastwerte.

Diese vier Zeilen werden bei steigender Taktflanke ausgeführt, wenn der Reset inaktiv ist.

```verilog
old1 <= sampled;
old2 <= old1;
old3 <= old2;
held <= qualified;
```

`held` speichert die Entscheidung des Filters. Das Register können wir vorerst beiseitelassen. Ich gab einen einzelnen Impuls auf Bit 0, um zu verfolgen, wo die 1 landet.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/pulse.png" style="display:block"><img src="/images/repairing-timing-slack/pulse.png" alt="Ein Impuls von 20 bis 40 ns erscheint in old1, old2 und old3 nacheinander bei 30, 50 und 70 ns." width="1560" height="614" loading="eager" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 1　Deck alles rechts von B ab. Im gelb markierten Zeitabschnitt liegt der Eingang schon auf Low, old1 aber noch auf High. Ein Klick auf die jeweilige Abbildung vergrößert sie.</figcaption></figure>

Bei A, also bei 30 ns, übernimmt `old1` eine 1. Bei 40 ns fällt der Eingangspegel. Liest du `old1` bei 45 ns aus, steht dort immer noch eine 1. Es gab ja noch keine weitere steigende Flanke.

Deck jetzt B wieder auf. Wenn ich den Code als Folge von Zuweisungen lese, schreibt die erste Zeile eine 0 in `old1` und die zweite liest sie gleich wieder aus. Woher kommt dann der High-Impuls an `old2` zwischen B und C?

Auf das kleine Zeichen `<=` kommt es an. Das sind nichtblockierende Zuweisungen. Beim Ausführen des Blocks werden zuerst die rechten Seiten ausgewertet. Erst danach übernehmen die Register ihre neuen Werte. Die erste Zeile liest `sampled = 0`. Die zweite liest noch `old1 = 1`.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/edge.svg" style="display:block"><img src="/images/repairing-timing-slack/edge.svg" alt="Unmittelbar vor B gilt für old1 D=0 und Q=1, für old2 dagegen D=1 und Q=0. Nach der Aktualisierung steht in old1 eine 0 und in old2 eine 1." width="760" height="328" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 2　Folge der grünen 1 von D oben rechts zu Q unten rechts. Zu sehen sind die stabilen Zustände der RTL-Simulation unmittelbar vor und nach B. Die Reset-Logik ist hier ausgeblendet.</figcaption></figure>

Für jedes Bit eines Registers gibt es ein D-Flipflop. An D liegt der Wert an, den es übernehmen kann. An Q steht der Wert, den es sich gemerkt hat. Nach der Flanke wird Q aktualisiert und behält seinen Wert, auch wenn sich D wieder ändert. Kurz nach B kann `old2.D` schon 0 sein, während `old2.Q` bis zu C bei 70 ns auf 1 bleiben muss.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/v92-registers.png" style="display:block"><img src="/images/repairing-timing-slack/v92-registers.png" alt="Schaltbild aus Yosys mit den Registern für die Abtastwerte in der unteren Reihe und dem Filterzustand darüber." width="1406" height="434" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 3　Folge in der unteren Reihe der Verbindung von Q zu D des nächsten Flipflops. Die blaue Leitung liefert den gemeinsamen Takt. An dieser Verbindung haben wir das Flipflop-Paar nach der Platzierung wiedererkannt.</figcaption></figure>

Im Silizium wartet nichts darauf, dass alle rechten Seiten gelesen sind. Im Flipflop steuert der Takt den Weg, über den die Daten hineingelangen. Eine Rückkopplung hält die gespeicherte Spannung aufrecht. Es dauert, bis die Schalter ihren Zustand wechseln und sich die internen Spannungen stabilisieren. **Könnte die neue 0 schon ins Flipflop gelangen, während es noch dabei ist, die 1 zu übernehmen?**

## Wie kann die 0 nach der Taktflanke ankommen und trotzdem 119 ps zu früh sein?

Die 1 muss so früh anliegen, dass `old2` sie bei B übernehmen kann. Das prüft die Setup-Prüfung. Die nachfolgende 0 darf erst eintreffen, wenn die Übernahme abgeschlossen ist. Das prüft die Hold-Prüfung. Wechselt der Pegel zu nah am Abtastzeitpunkt, kann das Flipflop den falschen Wert übernehmen oder länger brauchen, bis sein Zustand stabil ist. Ein negativer Slack bedeutet, dass das Timing-Modell unter diesen Bedingungen keine korrekte Übernahme garantieren kann. Daraus lässt sich kein Ausfall in einem bestimmten Taktzyklus vorhersagen.

Mein Takt läuft mit 50 MHz, ein Zyklus dauert also 20 ns. Die 1 startet bei A und hat einen ganzen Zyklus Zeit, um B zu erreichen. Die 0 startet bei B, **genau an der Flanke, an der die 1 übernommen wird**. Selbst wenn wir C auf 90 ns verschieben würden, bliebe der zeitliche Abstand zwischen den beiden Ereignissen bei B unverändert.

Im [vollständigen Bericht nach der Taktbaumsynthese](/images/repairing-timing-slack/hold-before.txt) fanden wir `_56079_` und `_56075_`, die Instanzen von `old1` und `old2` in Lane 0 von `engine[1]`. Wir fragten immer wieder genau diese beiden Instanzen über ihre Namen ab. Hätten wir nach jeder Korrektur den Pfad mit dem kleinsten Slack abgefragt, wären wir leicht bei einem anderen Register gelandet.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-37.png" style="display:block"><img src="/images/repairing-timing-slack/placed-37.png" alt="Vor der Korrektur sind das Startregister grün, das Logikgatter violett und das Zielregister rot markiert." width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 4　Das grüne Register gibt die Daten aus, das rote übernimmt sie. Das kleine violette Gatter sorgt für den synchronen Reset und lässt im Normalbetrieb die Daten durch. Die Leitungslaufzeiten sind hier noch Schätzwerte.</figcaption></figure>

Im Bericht steht `min`. Gesucht ist der frühestmögliche Ankunftszeitpunkt der neuen Daten. Wir betrachten hier den Fast Corner bei 1.32 V und −40 °C. Nehmen wir die steigende Flanke an der Taktquelle als Zeitnullpunkt und schauen wir uns die nächsten paar hundert Pikosekunden genauer an. Eine Nanosekunde entspricht 1000 ps.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/race-de.svg" style="display:block"><img src="/images/repairing-timing-slack/race-de.svg" alt="Die Taktflanke erreicht das Startregister bei 442.230 ps und das Zielregister bei 510.311 ps. Der Datenpegel fällt bei 594.892 ps, die Hold-Grenze liegt bei 713.850 ps." width="760" height="320" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 5　Die beiden blauen Punkte markieren dieselbe Taktflanke an zwei verschiedenen Pins. Rot markiert die neuen Daten, Grün den frühesten zulässigen Pegelwechsel. Die Zeitangaben beziehen sich auf die Taktquelle im Timing-Bericht.</figcaption></figure>

**Folgen wir zuerst den Daten.** Leitungen und Puffer verteilen den Takt über einen verzweigten Baum in der ganzen Schaltung. Bis die Flanke `old1.CLK` erreicht, sind 442.230 ps vergangen. Das Flipflop braucht weitere 110.490 ps, um Q auf Low zu ziehen. Das ist seine Clock-to-Q-Verzögerung. Nach dem violetten Gatter und einem kurzen Stück Leitung fällt der Pegel an `old2.D` bei **594.892 ps**.

**Folgen wir jetzt dem Takt am Zielregister.** Dieselbe Flanke erreicht `old2.CLK` bei 510.311 ps, ganze 68.081 ps später als am Startregister. Diese Differenz ist der Taktversatz zwischen den beiden Registern bei dieser Prüfung. Das Startregister hat also einen Vorsprung. Von den 152.662 ps zwischen der Taktflanke am Startregister und dem Eintreffen der neuen Daten bleiben nach der Taktflanke am Zielregister nur **594.892 − 510.311 = 84.581 ps**.

Hier kam ich nicht weiter. Ich hatte doch noch 84.581 ps. Wieso lag ich im Minus? Ich hatte drei Zeilen zu früh aufgehört zu lesen, nämlich bei der Ankunft der Taktflanke am Zielregister. Das Timing-Tool rechnete weiter.

```text
 510.311 ps    old2.CLK
+250.000 ps    clock uncertainty
 −25.579 ps    clock reconvergence pessimism
 −20.883 ps    library hold time
───────────
 713.850 ps    data required time
```

- **Im Projekt sind 250 ps als Reserve eingeplant.** In den Timing-Vorgaben steht `set_clock_uncertainty 0.2500 clk`. Damit berücksichtigen wir die Unsicherheit darüber, wann genau die Taktflanke eintrifft. Wir haben also keine 250 ps Jitter gemessen.
- **Die beiden Taktpfade haben einen Teil des Taktbaums gemeinsam.** Für eine konservative Hold-Prüfung geht das Tool davon aus, dass der Takt am Startregister früh und am Zielregister spät eintrifft. Schau im Bericht ein Stück weiter oben nach, dort tauchen in beiden Pfaden dieselben Puffer auf. Für den gemeinsamen Abschnitt kann ein und dieselbe Flanke unmöglich zugleich die kürzeste und die längste Zeit brauchen. Das Tool korrigiert diese zu pessimistische Annahme und zieht hier 25.579 ps ab.
- **Die Haltezeit aus der Zellbibliothek selbst beträgt −20.883 ps.** Die Zeitangaben der Bibliothek für D und CLK beziehen sich darauf, wann die Signale an den Pins ihre jeweilige Referenzspannung durchlaufen. Von dort aus haben die Signale unterschiedliche Wege bis zum internen Abtastpunkt. Bezieht man die Zeiten auf die Pins, kann die Hold-Grenze schon vor dem Zeitpunkt liegen, an dem das Taktsignal die Referenzspannung erreicht. Eine negative Haltezeit in der Bibliothek ist also durchaus möglich.

Mit den Rundungsabweichungen der einzelnen Zeilen ergibt das insgesamt etwa 713.850 ps. Meinen 84.581 ps musste ich also **713.850 − 510.311 = 203.539 ps** gegenüberstellen. Da war die fehlende Zeit.

**Hold-Slack = früheste Ankunft der Daten − frühester zulässiger Pegelwechsel = 594.892 − 713.850 = −118.958 ps.**

Ich wollte die 1 bei B schützen, ohne die Protokoll-Engine einen zusätzlichen Taktzyklus warten zu lassen. Was könnte ich der 0 in den Weg stellen, um sie ein wenig zu bremsen?

## Wie gewinnt ein Puffer Zeit, wenn am Ausgang dasselbe anliegt wie am Eingang?

Eine 0 auf einer Leitung entspricht einer niedrigen Spannung. Um eine Leitung von High auf Low zu bringen, müssen wir gespeicherte Ladung abführen. Zwischen der Leitung und benachbarten Leitern liegt eine Isolierschicht. Auch um das Gate des nächsten Transistors anzusteuern, braucht man Ladung. Diese Strukturen speichern Ladung, selbst wenn im Schaltbild kein Kondensator zu sehen ist.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/inverter.svg" style="display:block"><img src="/images/repairing-timing-slack/inverter.svg" alt="CMOS-Inverter beim Aufladen über den PMOS links und beim Entladen über den NMOS rechts." width="760" height="346" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 6　Schau auf die rechte Seite. A wechselt auf High, der untere NMOS leitet und Ladung fließt von Y über ihn in Richtung VSS ab. C steht für die gesamte kapazitive Last von Leitung, Bauelementen und nachfolgendem Eingang.</figcaption></figure>

Die beiden Transistoren bilden einen Inverter. Liegt der Eingang auf Low, leitet der obere PMOS. Über ihn lädt VDD den Ausgang auf den High-Pegel. Liegt der Eingang auf High, leitet der untere NMOS und entlädt den Ausgang in Richtung VSS. Aus einer 0 wird eine 1 und aus einer 1 eine 0.

Wie lange dauert das? Um die Spannung an einer Kapazität C um ΔV zu ändern, braucht man die Ladungsmenge `ΔQ = C × ΔV`. Ein Transistor kann nur einen begrenzten Strom liefern. Mit dem mittleren Strom I ergibt sich als grobe Näherung `Δt ≈ C × ΔV / I`. Muss derselbe Transistor eine größere Last treiben, dauert die Spannungsänderung länger. Das nächste Gatter kann erst schalten, wenn sich die Spannung an seinem Eingang weit genug geändert hat.

Schalten wir nun zwei Inverter hintereinander. Fällt der Eingang von 1 auf 0, muss sich zuerst der Knoten zwischen den beiden Invertern aufladen. Dann kann die zweite Stufe den Ausgang entladen. Die beiden Invertierungen heben sich auf. Die Zeiten fürs Laden und Entladen addieren sich.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/buffer-cmos.svg" style="display:block"><img src="/images/repairing-timing-slack/buffer-cmos.svg" alt="Zwei komplementäre Transistorpaare im Puffer buf_1 von IHP. Ist A auf 1, liegt net1 auf 0 und X auf 1." width="760" height="353" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 7　Ein gewöhnlicher Puffer. Grün markiert die beiden Transistoren, die leiten, sobald A stabil auf 1 liegt. Liegt A stabil auf 0, übernehmen die beiden anderen.</figcaption></figure>

Ich hatte erwartet, im Layout vier solche Transistoren zu finden. Dann klickte ich im OpenROAD Inspector auf die Zelle. Sie hieß `sg13cmos5l_dlygate4sd3_1`. Ich öffnete die IHP-Transistornetzlisten für den [gewöhnlichen Puffer](https://github.com/IHP-GmbH/IHP-Open-PDK/blob/e73adb4045731ddec21634146d536380057f6a26/ihp-sg13cmos5l/libs.ref/sg13cmos5l_stdcell/spice/sg13cmos5l_stdcell.spice#L194-L199) und [diese Verzögerungszelle](https://github.com/IHP-GmbH/IHP-Open-PDK/blob/e73adb4045731ddec21634146d536380057f6a26/ihp-sg13cmos5l/libs.ref/sg13cmos5l_stdcell/spice/sg13cmos5l_stdcell.spice#L520-L529) nebeneinander. Bei der Verzögerungszelle waren acht Transistoren aufgeführt.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/delay-cmos.svg" style="display:block"><img src="/images/repairing-timing-slack/delay-cmos.svg" alt="Vier komplementäre Transistorpaare in der Verzögerungszelle treiben nacheinander net1, net2, net3 und X." width="760" height="353" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 8　Jede Spalte ist ein Inverter. Geh von den gezeigten Werten aus und lass den Pegel an A fallen. Dann steigt net1, net2 fällt, net3 steigt und schließlich fällt X.</figcaption></figure>

Eine Angabe in der Netzliste ließ sich leicht nachprüfen. In der ersten und der letzten Stufe beträgt die Gatelänge 130 nm, in den beiden mittleren jeweils 500 nm. Ich bat den Assistenten, die Zelle aus der fertigen GDS-Datei zu extrahieren, damit ich mir ansehen konnte, wie diese Maße im Layout aussehen.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/cell-layers.png" style="display:block"><img src="/images/repairing-timing-slack/cell-layers.png" alt="KLayout-Ansicht der aktiven Gebiete, des Polysiliziums, der Kontakte und der Schicht Metal1 in der Verzögerungszelle." width="680" height="644" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 9　OpenROAD gibt für die Zelle eine Grundfläche von 4.32 × 3.78 µm an. In KLayout ist es zwischen all den kleinen Quadraten und verwinkelten Metallbahnen schwer, die Transistoren zu zählen. Blende Kontakte und Metall kurz aus.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/channels.svg" style="display:block"><img src="/images/repairing-timing-slack/channels.svg" alt="Acht Kanalgebiete entstehen dort, wo im fertigen GDS-Layout Polysilizium die aktiven Gebiete kreuzt. Die mittleren Spalten sind 500 nm breit." width="760" height="660" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 10　Die Zeichnung basiert auf den Polygonen der GDS-Datei. Grün zeigt die aktiven Gebiete, Gelb das Polysilizium und Rot die Schnittflächen. Die vier oberen und die vier unteren entsprechen P0 bis P3 und N0 bis N3 im Schaltbild.</figcaption></figure>

Schau dir die zweite rote Spalte an. Hier fließt der Strom horizontal zwischen Source und Drain. Die **horizontale Strecke von 500 nm ist die Gatelänge L**. Die vertikale Abmessung ist die Kanalbreite W. Bei ansonsten gleichen Bedingungen verringert ein längerer Kanal in der Regel die Treiberstärke und verändert die Gatekapazität. Zusammen mit den zusätzlichen Stufen sorgt das für mehr Verzögerung auf kleinem Raum.

Wie viele Pikosekunden wir gewonnen haben, verrät uns ein Lineal allerdings nicht. Wir müssen auch wissen, wie schnell sich die Eingangsspannung ändert und welche Last die Zelle treibt. Die Timing-Analyse nutzt dafür Tabellen mit Verzögerungswerten, die für diese Bedingungen ermittelt wurden, sowie die Widerstände und Kapazitäten der Verbindungsleitungen.

## Wenn eine Zelle schon ausreichte, warum fügte OpenROAD dann noch eine zweite ein?

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/placed-39.png" style="display:block"><img src="/images/repairing-timing-slack/placed-39.png" alt="Nach der ersten Korrektur sitzt die türkis markierte Zelle hold15684 neben dem verschobenen violetten Gatter." width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 11　Vergleiche das Bild mit Abb. 4. Das violette Gatter ist zur Seite gerückt und hat Platz für hold15684 gemacht.</figcaption></figure>

Im [Bericht nach der ersten Korrektur](/images/repairing-timing-slack/hold-after.txt) steht in der Zeile `hold15684/X` eine zusätzliche Verzögerung von 241.939 ps. Die neuen Daten treffen bei 831.592 ps ein, die Hold-Grenze verschiebt sich auf 714.129 ps. Die Differenz beträgt **+117.463 ps**. Damit war die Prüfung bestanden.

Ich bat den Assistenten, diese Zelle im fertigen Layout zu suchen. Direkt an ihrer linken Kante saß ein zweites Exemplar, `hold19641`.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/path-view.png" style="display:block"><img src="/images/repairing-timing-slack/path-view.png" alt="Im OpenROAD Inspector ist rechts hold15684 ausgewählt. Unmittelbar links daneben liegt hold19641." width="1184" height="646" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 12　Die rechte Zelle wurde zuerst eingefügt. Die linke kam später dazu, aber das Signal erreicht sie zuerst.</figcaption></figure>

War der Slack durch das Routing wieder unter null gerutscht? Wir holten den Stand unmittelbar vor der Korrektur in Schritt 46 hervor und überprüften dasselbe Flipflop-Paar.

```text
After first fix     831.592 − 714.129 = +117.463 ps
After global route  879.072 − 771.203 = +107.869 ps
```

Beim globalen Routing wird der Verlauf der Leitungen grob festgelegt. Damit kann das Tool Leitungslängen und Lasten besser abschätzen. Die Daten kamen 47.480 ps später an. Die Hold-Grenze verschob sich um 57.074 ps nach hinten. Wir verloren 9.594 ps an Slack und **bestanden die Prüfung trotzdem**.

Dann entdeckte ich in der [Projektkonfiguration](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/3c671b47cf485643a6b260785a54736c1c2e926e/src/config.json#L2-L8) zwei sehr ähnliche Namen direkt untereinander.

```json
{
  "PL_RESIZER_HOLD_SLACK_MARGIN": 0.10,
  "GRT_RESIZER_HOLD_SLACK_MARGIN": 0.12
}
```

Bei der Platzierung strebt das Tool einen Slack von 100 ps an, beim globalen Routing sind es 120 ps. Damit im Timing-Bericht `MET` steht, genügt schon null. Bis zum Ziel des zweiten Durchlaufs **fehlten dem Pfad 12.131 ps**.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/slack-de.svg" style="display:block"><img src="/images/repairing-timing-slack/slack-de.svg" alt="Fünf Hold-Prüfungen am Fast Corner für dasselbe Registerpaar. Bei der dritten besteht der Pfad die Prüfung, verfehlt aber den Zielwert." width="760" height="388" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 13　Der orangefarbene Balken in der dritten Zeile reicht über null hinaus. Kurz vor der kleinen Markierung bei 120 ps ist Schluss.</figcaption></figure>

Es gab noch eine weitere mögliche Erklärung, der wir nachgehen wollten. Die Leitung verzweigt sich. Brauchte vielleicht das andere Ziel die Korrektur? Der Zweig zu `held` hatte bereits +386.732 ps Slack. Wir wiederholten den Schritt zweimal mit derselben Ausgangsdatenbank und änderten in OpenROAD nur [die Option `-hold_margin`](https://openroad.readthedocs.io/en/latest/main/openroad/rsz/README.html#repair-timing).

**Bei 0.10 ns** beließ es das Tool bei einer Zelle und +107.869 ps Slack. Als wir **wieder 0.12 ns** einstellten, fügte es `hold19641` vor der ursprünglichen Zelle ein. Die Prüfung unmittelbar danach ergab +348.651 ps.

Damit war die zweite Zelle erklärt. Weil uns gerade einmal 12 ps fehlten, gewannen wir rund 241 ps. Das Tool fügt eben eine ganze Bibliothekszelle ein und verändert dabei die Last auf beiden Seiten. Den Kontrolllauf mit 100 ps beendeten wir an dieser Stelle. Ob die Variante mit nur einer Zelle die Prüfung auch nach dem Detailrouting bestanden hätte, wissen wir nicht.

## Beide Zellen sind eingebaut. Wozu noch einmal das Timing prüfen?

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/all.png" style="display:block"><img src="/images/repairing-timing-slack/all.png" alt="In OpenROAD überlagern sich Versorgungs- und Signalleitungen auf mehreren Ebenen." width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 14　Bei dieser Ansicht verlor ich den Überblick. Such dir in der Mitte eine waagerechte Linie aus und versuch herauszufinden, welche Pins sie verbindet.</figcaption></figure>

Um herauszufinden, was jede Zelle tatsächlich treibt, müssen wir den Leitungen folgen. Ich blendete alle unbeteiligten Netze aus. Öffne die nächste Abbildung und fang unten links an.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/route.png" style="display:block"><img src="/images/repairing-timing-slack/route.png" alt="Die Daten laufen von old1 unten links durch zwei Verzögerungszellen, dann zurück zum violetten Gatter und von dort nach oben zu old2." width="1280" height="564" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 15　old1.Q (grün) → hold19641 (gelb) → hold15684 (türkis) → Gatter (violett) → old2.D (rot). Auch die Abzweigung unten rechts trägt zur Last bei.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/detail.png" style="display:block"><img src="/images/repairing-timing-slack/detail.png" alt="Die Pins A und X der beiden benachbarten Zellen mit einer langen waagerechten Leiterbahn, die über beide Zellen verläuft." width="1280" height="612" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 16　Such den Pin X an der gelben Zelle und den Pin A an der türkisfarbenen. Die beiden Pins berühren sich fast. Zu welchem Netz gehört die lange Leitung, die über beide Zellen verläuft?</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal2.png" style="display:block"><img src="/images/repairing-timing-slack/metal2.png" alt="Auf Metal2 ist eine kurze waagerechte Verbindung zwischen den beiden Zellen zu sehen." width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 17　Hier ist nur Metal2 eingeblendet. Die Verbindung zwischen den Zellen, net19640, verläuft gerade einmal 0.96 µm in horizontaler Richtung. Auf dieser Ebene führt auch die Leitung vom Ausgang des violetten Gatters nach oben zu old2.D.</figcaption></figure>

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/metal3.png" style="display:block"><img src="/images/repairing-timing-slack/metal3.png" alt="Auf Metal3 führt die Leitung vom Ausgang der zweiten Zelle zurück zum Gatter auf der linken Seite." width="900" height="396" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 18　Wechsle zu Metal3. Die lange Leitung ist net15683, das Ausgangsnetz der zweiten Zelle. Sie führt 8.64 µm nach links bis zum Pin B_N am violetten Gatter.</figcaption></figure>

Zwischen den Metallebenen liegt eine Isolierschicht. Zwei Leitungen können sich in der Draufsicht überlagern und trotzdem getrennt verlaufen. Für einen Ebenenwechsel wird eine Öffnung in der Isolierschicht mit leitfähigem Material gefüllt. Innerhalb der Zelle verbindet ein Kontakt ein aktives Gebiet oder ein Gate mit der ersten Metallebene. Ein Via verbindet zwei Metallebenen miteinander.

<figure style="margin: 1.75rem 0"><a href="/images/repairing-timing-slack/via-stack.svg" style="display:block"><img src="/images/repairing-timing-slack/via-stack.svg" alt="Derselbe Ausschnitt des GDS-Layouts auf Metal1, Metal2 und Metal3 zeigt, dass Via1 und Via2 denselben Mittelpunkt haben." width="760" height="365" loading="lazy" decoding="async" style="display:block;margin:auto;border-radius:8px"></a><figcaption style="font-size:.9em;color:var(--text);line-height:1.6;margin-top:.6rem">Abb. 19　Drei Ansichten in der Nähe von hold15684.X. Die gelben Quadrate markieren an derselben Stelle zwei reale Öffnungen von jeweils 190 nm × 190 nm mit dem gemeinsamen Mittelpunkt (1294.080, 345.660) µm.</figcaption></figure>

Fang links auf Metal1 an. Über Via1 gelangen wir zu Metal2 in der Mitte. An genau denselben Koordinaten führt Via2 hinauf zu Metal3 auf der rechten Seite. Jetzt können wir der langen Leitung zurück nach links folgen.

Schau noch einmal auf die Abzweigung unten rechts in Abb. 15. Die erste Zelle treibt nur den Eingang der zweiten. Die zweite treibt zwei Eingänge. In der Spalte `Fanout` des Abschlussberichts steht die Anzahl der empfangenden Pins. Such die beiden X-Pins und lies die Werte in dieser Spalte ab. Tatsächlich stehen dort 1 und 2.

Die Leitung hat einen elektrischen Widerstand und eine Kapazität gegenüber benachbarten Leitern. Auch die Vias tragen zum Widerstand bei. Endlich können wir einige der Strukturen zeigen, die sich im Schaltbild des Inverters hinter dem C verbergen. Nach dem Detailrouting folgt die Extraktion. Dabei berechnet das Tool aus der Geometrie der Leiterbahnen die parasitären Widerstände und Kapazitäten und speichert sie in einer SPEF-Datei. Mit dieser Datei, der Netzliste auf Gatterebene, den Timing-Bibliotheken und den Timing-Vorgaben führten wir die statische Timing-Analyse erneut durch.

Hier sind die Zeilen, die mich im [abschließenden Hold-Bericht für den Fast Corner](/images/repairing-timing-slack/hold-fast.txt) interessierten, diesmal wieder in Nanosekunden.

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

`Delay` gibt an, welche Verzögerung in diesem Schritt hinzukommt. `Time` ist die bis dahin aufgelaufene Zeit. Zwei Exemplare exakt derselben Zelle brauchten 229.998 ps und 253.173 ps.

Schau weiter links in die Spalte `Cap`. Der erste Ausgang treibt eine Last von 0.001635 pF, der zweite von 0.009668 pF. Die Kapazität ist also fast sechsmal so groß, doch die Verzögerungen unterscheiden sich nur um 23.175 ps. Die lange Leitung belastet die letzte Stufe. In jeder Zelle müssen noch drei weitere Stufen schalten, und auch die Eingangsflanken unterscheiden sich. Wer die gesamte Verzögerung im Verhältnis der externen Lasten hochrechnet, rechnet die Verzögerung dieser drei internen Stufen gleich mit hoch.

Am Ende beträgt der **Hold-Slack +325.496 ps**. Eine letzte Frage bleibt. Kommt die 0 noch rechtzeitig vor C bei `old2` an, nachdem wir sie mit so viel Aufwand gebremst haben?

Dafür öffnete ich den [Setup-Bericht für den Slow Corner](/images/repairing-timing-slack/setup-slow.txt). Diesmal ziehen wir die späteste Ankunftszeit der Daten von der spätesten zulässigen Ankunftszeit ab. Der Setup-Slack lag unmittelbar vor der zweiten Korrektur bei +18.402075 ns und direkt danach bei +17.798779 ns. Wir hatten also rund 603 ps verbraucht. Nach dem Detailrouting blieben uns auf diesem Pfad noch **+17.796852 ns**. An anderen Stellen der Schaltung betrug der kleinste Setup-Slack nur +0.963682 ns und der kleinste Hold-Slack +104.905 ps.

Wenn ich das nächste Mal auf einen negativen Setup-Slack stoße, gehe ich die Spalte `Delay` von unten nach oben durch. Bei einer langen Kette von Gattern könnte es helfen, die Logik zu vereinfachen oder eine weitere Pipeline-Stufe einzufügen, wenn das Protokoll einen zusätzlichen Zyklus zulässt. Ein kleines Gatter, das eine lange Leitung und viele Eingänge treibt, stellt mich vor ein anderes Problem. Verteile ich die Last auf mehrere Puffer, kann das erste Gatter unter Umständen so viel schneller schalten, dass es die Verzögerung der zusätzlichen Stufen wettmacht. Ob das klappt, zeigt nur die Timing-Analyse des gesamten Pfads. Bei einer Hold-Korrektur würde ich außerdem jeden Zweig prüfen. Hat ein anderes Ziel nur noch wenig Setup-Slack, würde ich versuchen, nur den Zweig zu verzögern, der es braucht.

Wenn ich mir heute den kleinen High-Impuls zwischen B und C ansehe, kann ich erklären, was ich von den beiden Zellen wollte. **Bei B soll `old2` genug Zeit haben, sich die 1 zu merken. Bei C soll die 0, die wir bewusst abgebremst haben, schon bereitstehen.**

---

### Den Pfad erneut prüfen

Ich habe die Implementierung von [PPE-1 V9.2](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/3c671b47cf485643a6b260785a54736c1c2e926e) aus dem Tiny Tapeout IHP LibreLane Classic Flow verwendet, einschließlich der früheren Zwischenstände der Platzierung, die auch diese Revision nutzt. Das Zeitdiagramm stammt aus einer Simulation des isolierten Filters ohne Laufzeiten. Die Pikosekundenwerte stammen aus der statischen Analyse. Messwerte vom Silizium habe ich noch keine. Mit einer neuen Netzliste können sich die Instanznummern ändern.

Nachdem ich die passenden Bibliotheken, die Netzliste, die Timing-Vorgaben und die parasitären Widerstände und Kapazitäten in OpenROAD oder OpenSTA geladen habe, verwende ich für beide Prüfungen die folgenden Befehle. `min` prüft Hold und `max` prüft Setup. Die vollständige Aufschlüsselung der Taktpfade zeigt, woher die ursprünglichen 68.081 ps Taktversatz kamen.

```tcl
foreach kind {min max} {
    report_checks -from [get_pins _56079_/CLK] \
        -to [get_pins _56075_/D] -path_delay $kind \
        -format full_clock_expanded -digits 6
}
```

[Alle 36 Prüfungen als CSV herunterladen](/images/repairing-timing-slack/path.csv). Die Zeilen `38` und `40` zeigen den Stand vor und nach der ersten Korrektur, `before` und `immediate` den Stand vor und nach der zweiten. `control-after` steht für den Kontrolllauf mit 100 ps. Für `final` wurden die nach dem Detailrouting extrahierten parasitären Widerstände und Kapazitäten verwendet. Für jeden Stand sind beide Prüfungen an jeweils drei Prozessecken enthalten.
