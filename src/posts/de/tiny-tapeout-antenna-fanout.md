---
title: "Tiny Tapeout: Wie Antennendioden zweimal mein Fanout-Budget sprengten"
description: "Aus sechs Lasten an einem Netz wurden 13. Beim nächsten Mal reichte eine einzige Diode. Was ich aus zwei Layouts über das Aufteilen langer Netze in PPE-1 gelernt habe."
date: 2026-12-16
category: Physikalischer Entwurf
tags: [Tiny Tapeout]
draft: false
---

Am meisten habe ich aus dem zweiten Fehlschlag gelernt. Dafür reichte **eine einzige Diode**.

PPE-1 ist meine programmierbare Protokoll-Engine für Tiny Tapeout IHP. Im [Entwurf für V9.1](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/info.yaml) teilten sich der Controller und vier Timing-Engines eine Fläche von 8 × 4 Tiles mit sechs SRAM-Makros. Die RTL-Tests liefen erfolgreich durch. Die physikalische Implementierung scheiterte an der elektrischen Prüfung nach dem Routing.

Im Logikschaltbild war das Problem leicht zu übersehen. Dort waren alle Empfänger des Signals eingezeichnet. Die Antennendioden, die erst später beim Routing hinzukamen, konnten dort noch gar nicht auftauchen.

## Aus sechs Lasten wurden dreizehn

Im [ersten lokalen Layout](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/docs/V9.md#v91-physical-implementation) trieb ein Puffer sechs funktionale Lasten. Sein Grenzwert lag bei acht. Um Verstöße gegen die Antennenregeln zu beheben, kamen sieben Dioden an diesem Netz hinzu. Damit waren es dreizehn Lasten. Fünf zu viel.

[OpenROAD kann Dioden einfügen](https://openroad.readthedocs.io/en/latest/main/openroad/grt/README.html#repair-antennas), um Verstöße gegen die Antennenregeln zu beheben. In diesem Entwurf zählten die Eingänge der Dioden zum Fanout des Treibers. Die Behebung eines physikalischen Problems hatte also das Ergebnis einer anderen Prüfung verändert.

Mit der [ersten Änderung](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/ed1ef0f4b29073bd56eb6c6066ac6cfaab50f55d) suchte der Planer nach gepufferten Signalen mit sechs bis acht funktionalen Lasten. Lag zwischen zwei Gruppen von Pins ein vertikaler Abstand von mindestens 250 µm, konnte der Planer die weiter entfernte Gruppe an einen neuen Puffer anschließen. Auf jeder Seite durften höchstens fünf funktionale Lasten verbleiben. Auf der ursprünglichen Seite zählte der Eingang des neuen Puffers mit.

So blieb Spielraum für spätere Korrekturen. Dabei setzte ich allerdings voraus, dass ich gefährdete Netze an einer großen vertikalen Lücke erkennen würde.

## Bei einem voll ausgelasteten Puffer reicht eine Last zu viel

Im zweiten lokalen Layout fiel ein anderes Netz auf. Acht Empfänger belegten bereits alle acht verfügbaren Plätze. Eine einzige Diode erhöhte die Zahl auf neun.

Die Pins eines langen Netzes können sich in kleinen Schritten über eine große Strecke verteilen, ohne dass irgendwo eine große vertikale Lücke entsteht. Mit der [zweiten Änderung](https://github.com/HaibaraAIsuki/ttihp-verilog-template/commit/4368b7817d63886538611e8e51725928394cc00d) kam für voll ausgelastete Puffer eine Ausweichregel hinzu. Wenn die erste Regel nicht griff, addierte der Planer die horizontale und die vertikale Spannweite der Pinpositionen. Ab einer Summe von 250 µm schloss er die vier Empfänger mit der größten Manhattan-Distanz zum Treiber an einen neuen Puffer an.

So verteilen sich die Lasten bei dieser Aufteilung, bevor neue Dioden hinzukommen.

```text
Before
A ── 8 receivers                8/8

After
A ─┬ 4 receivers                5/8
   └ B input
     B ── 4 receivers           4/8
```

Hier schreibt man schnell **4 + 4** hin. Doch A treibt weiterhin den Eingang von B. Die beiden Treiber sehen also **5 und 4** Lasten. Damit bleiben bei A noch drei und bei B noch vier Plätze frei. Sieben freie Plätze auf zwei Netzen helfen wenig, wenn alle sieben Dioden auf demselben Zweig landen.

Der [Planer](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/librelane_plugin_ppe.py#L134-L178) geht von der aktuellen Platzierung aus. Er berücksichtigt nur Netze mit genau einem als Puffer erkannten Treiber und mindestens zwei verschiedenen vertikalen Pin-Koordinaten. Selbst die Ausweichregel überspringt ein rein horizontales Netz, dessen Pins alle in einer Reihe liegen. Der Schwellenwert von 250 µm ist eine Faustregel für dieses Projekt. Wie viele Dioden der Router einfügen wird, lässt sich daraus nicht vorhersagen.

## Was die Läufe auf GitHub tatsächlich geprüft haben

Die Lastzahlen oben stammen aus meinen Notizen zu den lokalen Layouts. Die Protokolle der Läufe auf GitHub erlauben eine unabhängige Überprüfung. Beide fehlgeschlagenen Jobs brachen bei `design__max_fanout_violation__count` ab. Aus der Fehlermeldung allein geht nur hervor, dass die Kennzahl fehlte oder ungleich null war. Welches Netz betroffen war, verrät sie nicht.

- [7b1e154](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49069161900/job/150938446981) scheiterte an der elektrischen Prüfung. Damals gab es noch keine Regel zum Aufteilen langer Netze.
- [ed1ef0f](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49071941183/job/150947308877) protokollierte 11 verschiedene Aufteilungen langer Netze. Dieselbe Prüfung schlug weiterhin fehl.
- [4368b78, erster Lauf](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49079249895/job/150970269870) und [zweiter Lauf](https://github.com/HaibaraAIsuki/ttihp-verilog-template/actions/runs/49203567980/job/151366480210) protokollierten jeweils 139 verschiedene Aufteilungen. In beiden Workflows verliefen die GDS-Erzeugung, der Precheck und die funktionale Simulation auf Gatterebene erfolgreich.

Um die Zahl nachzuvollziehen, speichere das Textprotokoll eines einzelnen **gds**-Jobs als `gds.log`. Zähle die unterschiedlichen Namen der Puffer, die das [Platzierungsskript](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/isolate.tcl#L28-L55) eingefügt hat.

```sh
grep -Eo 'Split [^ ]+ with longbuf_[0-9]+' gds.log |
  awk '{print $NF}' | sort -u | wc -l
```

Die 139 Aufteilungen zeigen, wie oft die Regel gegriffen hat. Daraus lässt sich weder schließen, dass 139 Netze die Prüfung verfehlt hätten, noch dass diese Lösung die kostengünstigste war.

## Was ich beim nächsten Layout prüfen würde

Ich würde zuerst die Lasten am fertig gerouteten Netz erfassen, die funktionalen Eingänge von den Zellen zur Fehlerbehebung trennen und jeden neuen Puffereingang mitzählen. Dann würde ich das Routing erneut ausführen und das Ergebnis noch einmal prüfen.

Für PPE-1 [gilt weiterhin](https://github.com/HaibaraAIsuki/ttihp-verilog-template/blob/4368b7817d63886538611e8e51725928394cc00d/librelane_plugin_ppe.py#L6-L21), dass an Netzen und Pins keine Verstöße gegen die Antennenregeln verbleiben dürfen. Auch die Grenzwerte für Fanout, Slew und Kapazität müssen ausnahmslos eingehalten werden. An allen drei konfigurierten Timing-Corners müssen Setup- und Hold-Slack jeweils mindestens null betragen. Die beiden erfolgreichen Läufe auf GitHub belegen, dass diese Revision die Prüfungen unter diesen Bedingungen bestanden hat. Offen sind noch das Timing auf der Platine und die Messungen am gefertigten Chip.
