---
title: "Wie sich die Schichtbildung in der Halbleiterfertigung verändert hat"
description: "Das Oxid unter dem Gate kann direkt auf Silizium wachsen. Für das Oxid zwischen Aluminiumleitungen braucht man ein anderes Verfahren. Vom Oxidationsofen über Wolframkontakte und Atomlagenabscheidung bis zu rückseitigen Kontakten gestapelter Transistoren."
date: 2026-12-20
category: Halbleiterfertigung
tags: [CVD, ALD, CFET]
draft: false
---

Bei der Schichtbildung entsteht auf dem Wafer eine dünne Schicht mit der gewünschten Dicke und Zusammensetzung. Für manche Schichten lässt sich das Material der Waferoberfläche selbst nutzen. Bei der Dünnschichtabscheidung führt man Material von außen zu, das sich an der Oberfläche anlagert oder dort chemisch reagiert. In der Waferfertigung braucht man solche Schichten immer wieder. Beim Bau der Transistoren trennt eine Isolierschicht das Gate vom Kanal. Danach verbinden metallgefüllte Kontaktlöcher die Transistoren mit der ersten Verdrahtungsebene. In jeder Verdrahtungsebene isolieren dünne Schichten die benachbarten Leiterbahnen voneinander.

## 01 Überblick und Funktionsprinzip

Als man früher Transistoren mit Siliziumgate fertigte, musste man unter dem Gate eine Schicht aus Siliziumdioxid wachsen lassen. Dazu schob man den Siliziumwafer in einen über 900 °C heißen Ofen und ließ die Siliziumoberfläche oxidieren. Waren auf dem Chip erst einmal die Aluminiumleiterbahnen verlegt, konnte man den Raum zwischen zwei Leiterbahnen auf diese Weise nicht mehr mit Siliziumdioxid füllen. Das Aluminium vertrug so hohe Temperaturen nicht, und zwischen den Leiterbahnen gab es auch kein Silizium, das man hätte oxidieren können. Es ging wieder um eine Schicht aus Siliziumdioxid, doch diesmal brauchte man andere Ausgangsstoffe und eine andere Anlage.

### 1.1 Schichten vom Gate bis zur Verdrahtung

Schneidet man einen Chip quer durch alle Schichten auf und verfolgt eine Leiterbahn nach unten, sieht man, wie sie über eine Reihe senkrechter Metallpfropfen mit dem Source- oder Drain-Gebiet eines Transistors an der Waferoberfläche verbunden ist. Der Weg führt durch mehrere Verdrahtungsebenen. Die Leiterbahnen kreuzen sich in unterschiedlicher Höhe, voneinander getrennt durch Isolierschichten. Nur dort, wo eine elektrische Verbindung entstehen soll, öffnet man ein Loch in der Schicht und füllt es mit Metall.

<figure><a href="/images/semiconductor-thin-films/cross-section.svg" style="display:block"><img src="/images/semiconductor-thin-films/cross-section.svg" width="760" height="354" alt="Querschnitt von der zweiten Metallebene bis zum Drain" loading="eager" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 1</strong>　Die rote Linie führt von M₂ durch ein Via zu M₁ und über den Wolframkontakt W zum Drain D. Alle Skizzen lassen sich durch Anklicken vergrößern. Sie sind schematisch und nicht maßstabsgetreu.</figcaption></figure>

Auf diesem Weg wird der Wafer immer wieder beschichtet. Mal soll eine Schicht die ganze Oberfläche bedecken, mal darf ein Kristall nur auf freiliegendem Silizium wachsen. Beim Wolframkontakt in der Zeichnung folgen zwei sehr unterschiedliche Aufgaben aufeinander. Zuerst soll eine möglichst dünne Schicht an den Lochwänden kaum Platz beanspruchen. Anschließend muss der gesamte freie Raum gefüllt werden.

<div id="der-wafer-im-oxidationsofen" aria-hidden="true"></div>

### 1.2 Woher das Silizium bei thermischer Oxidation und CVD kommt

Die thermische Oxidschicht zwischen Gate und Kanal wächst direkt auf dem einkristallinen Silizium. Sie ist sehr dicht und bildet mit dem darunterliegenden Silizium eine stabile Grenzfläche. Bei der thermischen Oxidation reagiert ein Feststoff mit einem Gas. Das Oxidationsmittel führt man dem Ofen von außen zu, das Silizium stammt aus dem Wafer selbst. Je dicker die Oxidschicht wird, desto weiter wandert die Grenzfläche zwischen Silizium und Oxid ins Innere des Wafers.

Ist die Siliziumoberfläche bereits mit anderen Materialien bedeckt, kann man sowohl das Silizium als auch den Sauerstoff von außen zuführen. Lässt man ein siliziumhaltiges Gas und ein Oxidationsmittel an der Waferoberfläche miteinander reagieren, scheidet sich das entstehende Siliziumdioxid dort ab. Dieses Verfahren, bei dem man aus gasförmigen Ausgangsstoffen durch eine chemische Reaktion eine Schicht wachsen lässt, heißt chemische Gasphasenabscheidung (CVD).

<figure><a href="/images/semiconductor-thin-films/oxidation-cvd.svg" style="display:block"><img src="/images/semiconductor-thin-films/oxidation-cvd.svg" width="760" height="300" alt="Thermische Oxidation von Silizium und CVD von Oxid über Aluminium" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 2</strong>　Links markiert die gestrichelte Linie die ursprüngliche Siliziumoberfläche. Die neue Grenzfläche liegt tiefer. Rechts liefert Silan das Silizium für die Schicht.</figcaption></figure>

### 1.3 Materialzufuhr beim Sputtern, bei der Atomlagenabscheidung und in der Galvanik

Beim Sputtern schlagen Ionen Atome aus einem metallischen Target gegenüber dem Wafer. Die Atome gelangen auf den Wafer. Das ist eine Form der physikalischen Gasphasenabscheidung (PVD). Bei der Atomlagenabscheidung (ALD) kommen zwei gasförmige Stoffe abwechselnd mit der Oberfläche in Kontakt. Jede Teilreaktion kommt von selbst zum Stillstand. Mit jedem Zyklus wächst die Schicht weiter.

Auch eine Flüssigkeit kann das Material liefern. Beim Galvanisieren nehmen Kupferionen aus dem Bad an einer leitenden Oberfläche Elektronen auf und scheiden sich als Metall ab. Eine weitere Anforderung kann die Kristallorientierung sein. Soll sich der neue Kristall am Gitter des darunterliegenden ausrichten, braucht man Epitaxie. Die chemische Formel der Schicht allein reicht für die Wahl der Anlage kaum aus.

## 02 Prozessziel und Anforderungen an den Wafer

<div id="ii-wie-verbindet-man-den-transistor-mit-der-metallleiterbahn" aria-hidden="true"></div>

### 2.1 Leitende und isolierende Bereiche am Kontaktloch

Schon an einem einzigen Metallkontakt kann man mehrere Schritte der Schichtbildung zählen. Man muss die Leiterbahnen verlegen, die Löcher mit Metall füllen und die Isolierschichten herstellen. Oft kleidet man die Lochwände vor dem Füllen noch mit einer oder zwei sehr dünnen Schichten aus, damit das Metall gut haftet und nicht in das umgebende Material diffundiert.

Zwischen Source oder Drain eines Transistors und der ersten Metalllage liegt eine Isolierschicht. Um beide miteinander zu verbinden, muss man zunächst ein Kontaktloch in dieser Schicht öffnen. Die Löcher wurden immer enger, ihre Tiefe nahm aber nicht im selben Maß ab. Beim herkömmlichen Aluminiumsputtern hatte sich an der Öffnung schon reichlich Aluminium abgelagert, während der Boden noch nicht vollständig bedeckt war. Verwendet man gasförmige Ausgangsstoffe, können die Gase in das Loch eindringen. An den Wänden scheidet sich eine Wolframschicht ab, die nach und nach das ganze Loch ausfüllt. Diese senkrechte Metallsäule nennt man Wolframpfropfen (W-plug).

Am Boden des Kontaktlochs liegt Silizium frei, an den Seitenwänden das Dielektrikum. Am Boden muss der Kontakt Strom leiten und zugleich verhindern, dass Wolfram ins Silizium diffundiert. Am Dielektrikum der Seitenwände wiederum haftet Wolfram schlecht. Kleidet man das Loch vor der Wolframabscheidung mit Titan und Titannitrid (Ti/TiN) aus, sorgt man für gute Haftung und schafft zugleich eine Diffusionsbarriere.

Ausgangspunkt ist der Wafer unmittelbar nach dem Ätzen der Kontaktlöcher. Der Boden muss den vorgesehenen Siliziumbereich kontaktieren. Das umliegende Dielektrikum soll intakt bleiben. Vor der nächsten Verdrahtungsebene müssen die Oberseiten der Kontakte freiliegen. Metallreste auf dem Dielektrikum könnten benachbarte Kontakte kurzschließen.

<div id="i-wie-heiß-darf-der-siliziumwafer-werden" aria-hidden="true"></div>

<div id="wie-viel-wärme-vertragen-die-fertigen-strukturen-noch" aria-hidden="true"></div>

### 2.2 Thermisches Budget und mechanische Spannungen

Hat man durch Implantation von Dotieratomen in den Siliziumwafer die Source- und Drain-Gebiete der Transistoren festgelegt und schiebt ihn anschließend wieder in einen etwa 900 °C heißen Ofen, können die Dotieratome in die Umgebung diffundieren. Je höher die Temperatur und je länger der Wafer im Ofen bleibt, desto eher verändert sich das ursprünglich vorgesehene Dotierprofil. Wenn Ingenieure vom „thermischen Budget“ sprechen, geht es vereinfacht gesagt darum, welche Temperaturen die bereits gefertigten Strukturen noch wie lange vertragen.

Auch bei eingehaltenem Temperaturbudget kann eine verspannte Schicht den Wafer krümmen. Bei schlechter Haftung löst sich die Schicht womöglich erst beim Polieren oder bei Temperaturwechseln ab. Zum Vergleich zweier Prozesse erfasst man die Waferkrümmung vor und nach der Abscheidung, die Oberflächenrauheit und mögliche Ablösungen in den Folgeschritten.

### 2.3 Gleichmäßigkeit, Kantenbedeckung und Füllqualität

Ein Dickenprofil von der Mitte bis zum Rand zeigt die Verteilung auf einem Wafer. Misst man auf jedem Wafer an denselben Stellen und vergleicht die Mittelwerte, erkennt man Unterschiede zwischen den Wafern. Beide Prüfungen können gut ausfallen, obwohl einzelne Kontakte fehlerhaft sind.

Ein Rechenbeispiel mit 10 nm auf der ebenen Fläche, 8 nm auf halber Höhe der Seitenwand und 4 nm in der Bodenmitte ergibt eine Bedeckung von 80 % an der Wand und nur 40 % am Boden. Bezugsgröße ist jeweils die Schichtdicke auf der Ebene. An der dünnsten Stelle muss die Auskleidung noch geschlossen sein. Nach der Wolframfüllung prüft man auf Hohlräume, auf Isolation zwischen den Kontakten nach dem Polieren und auf den Widerstand der Verbindung.

<figure><a href="/images/semiconductor-thin-films/coverage.svg" style="display:block"><img src="/images/semiconductor-thin-films/coverage.svg" width="760" height="294" alt="Messpunkte auf dem Wafer, lokale Schichtdicken und ein Hohlraum im Kontakt" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 3</strong>　A zeigt Messpunkte auf dem Wafer. B zeigt beispielhafte Dicken in nm auf der Ebene, an der Wand und am Boden. In C verbirgt sich unter der geschlossenen Metalloberfläche ein Hohlraum.</figcaption></figure>

## 03 Anlagenaufbau und Zusammenspiel der Systeme

### 3.1 Zusammenspiel von Gaszufuhr, Heizung und Vakuumsystem

In einer Waferfabrik braucht man nur dem Gasstrom zu folgen, um den Grundaufbau einer Anlage zur Gasphasenabscheidung zu verstehen. Die Ausgangsstoffe kommen aus der Gasversorgung. Flüssige und feste Ausgangsstoffe muss man zunächst in die Dampfphase überführen. Die Gase gelangen in die Prozesskammer und strömen über den Wafer, der auf einem Substrathalter liegt. Die Energie für die Reaktion liefert eine Heizung oder ein Hochfrequenzgenerator. Eine Vakuumpumpe oder die Abluftanlage saugt die restlichen Gase und die Nebenprodukte der Reaktion ab. Schadstoffe müssen anschließend noch in der Abgasreinigung entfernt werden.

Man stelle sich eine dichte Kammer mit nur einem Einlass vor. Strömt Gas ein, steigt der Druck. Auch mit einer Pumpe hängt der Druck noch vom Zulauf ab. Um den Durchfluss bei konstantem Druck zu verändern, dosiert ein Massendurchflussregler (MFC) das Gas am Einlass. Ein Druckmessgerät liefert den Istwert an den Regler. Bei zu hohem Druck öffnet dieser die Drosselklappe vor der Pumpe weiter, bei zu niedrigem schließt er sie ein Stück.

<figure><a href="/images/semiconductor-thin-films/reactor.svg" style="display:block"><img src="/images/semiconductor-thin-films/reactor.svg" width="760" height="376" alt="Gasleitungen, beheizter Träger und Druckregelkreis einer Beschichtungskammer" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 4</strong>　A und B haben eigene Ventile. Inertgas strömt über eine dritte Leitung ein. Durchgezogene Linien zeigen Gaswege, rote Strichlinien Signale. Die Regler vergleichen Druck P und Temperatur T mit den Sollwerten P₀ und T₀ und stellen Drosselklappe und Heizleistung ein. <a href="https://www.asm.com/our-technology-products/ald" hreflang="en">ASM · ALD</a></figcaption></figure>

Die Heizung lässt sich ähnlich regeln. Das Thermoelement erfasst jedoch die Temperatur an seiner Einbaustelle, das Druckmessgerät den Gesamtdruck am Messanschluss. Selbst bei deckungsgleichen Messkurven können sich der Partialdruck einer Komponente, die Oberflächentemperatur des Wafers und die Schichtdicke am Lochboden unterscheiden.

### 3.2 Wärmeverteilung im Chargenofen und in der Einzelwaferkammer

Will man im Frontend eine dichte Siliziumnitridschicht abscheiden, kann man Dichlorsilan und Ammoniak in einen 700 bis 800 °C heißen Ofen für die Niederdruck-CVD (LP-CVD) leiten. Senkt man den Druck im Ofen auf einige zehn Pascal, legen die Gasmoleküle zwischen zwei Zusammenstößen längere Strecken zurück und gelangen so leichter in die Zwischenräume der Wafer. Solche Öfen verwendet man auch häufig zur Abscheidung von Siliziumoxid bei hohen Temperaturen.

Ein typischer Chargenofen hat ein inneres und ein äußeres Quarzrohr. Die Heizung umgibt das Außenrohr und erwärmt die Ofenwand zusammen mit den Wafern. Daher der Name Heißwandofen. Die Wafer liegen waagerecht und mit etwas Abstand übereinander im Quarzboot. Das Gas tritt unten in das Innenrohr ein, strömt an den einzelnen Wafern vorbei nach oben, über den oberen Rand des Innenrohrs hinweg und durch den Zwischenraum zwischen beiden Rohren wieder nach unten. Dort saugt es die Vakuumpumpe ab.

In einem Heißwandofen lassen sich viele Wafer auf einmal bearbeiten. Es dauert allerdings lange, bis das ganze Quarzrohr heiß ist, und auch an der heißen Rohrwand scheidet sich Material ab. In einer Kaltwandanlage heizt man vor allem den Substrathalter, auf dem der Wafer liegt. Die umgebenden Kammerwände bleiben kühler, sodass sich dort viel weniger Material ablagert. Viele Kaltwandanlagen bearbeiten jeweils nur einen Wafer. Bei großen Stückzahlen dauert es entsprechend lange, bis eine ganze Charge fertig ist. Unter anderem wegen der begrenzten Temperaturbeständigkeit des Substrathalters arbeiten manche Niederdruckanlagen mit kalten Wänden bei Temperaturen unter 500 °C. Man setzt sie häufig zur Metallabscheidung ein.

### 3.3 HF-Leistung, Sputtertarget und gekühlte Rückplatte

Nimmt man bei manchen Anlagen zur Plasmaabscheidung die Verkleidung ab, fällt auf, wie sehr Gasversorgung, Pumpsystem und Hochfrequenztechnik denen einer Ätzanlage ähneln. Bei der elektrischen Beschaltung beider Anlagen lohnt es sich, auf ein Detail zu achten. Auf welcher Seite die Hochfrequenzvorspannung anliegt, beeinflusst, welche Oberfläche die Ionen bombardieren. Das lässt sich so nutzen, dass ein und dieselbe Anlage den Spalt zwischen zwei Leiterbahnen mit Isoliermaterial füllt und gleichzeitig das überschüssige Material an der Spaltöffnung wieder wegätzt.

Beim Gleichstrom-Magnetronsputtern liegt das Metalltarget auf negativem Potenzial. In der Argonentladung bei niedrigem Druck werden positive Ionen zum Target hin beschleunigt und schlagen Metallatome heraus. Zum Reinigen lässt sich die Vorspannung auf der Waferseite anlegen. Diese Sputterreinigung kommt später am Boden der Kontaktlöcher zum Einsatz.

Das Target ist auf eine von Kühlwasser durchströmte Kupferplatte gelötet. Magnete dahinter halten die Elektronen in der Nähe der Targetoberfläche und sorgen so für eine hohe Plasmadichte. Auf einem Target, das schon eine Weile im Einsatz ist, sieht man oft eine ringförmige Rille. Dort ist der Ionenbeschuss am stärksten und das Metall am schnellsten verbraucht. Bei manchen Targets führt man diesen Ringbereich schon bei der Herstellung etwas dicker aus. So lässt sich das ganze Target länger nutzen.

Sputtert man ein Titantarget, kann man dem Argon Stickstoff und gegebenenfalls noch etwas Sauerstoff beimischen. Bei der Reaktion von Titan mit diesen Gasen kann Titannitrid (TiN) oder Titanoxinitrid (TiON) entstehen. Durch gezielte Einstellung der Schichtzusammensetzung und der Struktur der Korngrenzen lässt sich die Diffusion von Metall entlang der Korngrenzen erschweren. Dieses Verfahren heißt reaktives Sputtern.

### 3.4 Vakuumtransfer und getrennte Reaktandenpulse

Zwischen Atmosphäre und Vakuum liegt eine Schleuse mit zwei Türen. Nach dem Schließen der Außentür pumpt man die Schleuse auf den Übergabedruck ab. Erst dann öffnet sich die Innentür für den Roboter. Die Prozesskammern bleiben beim Be- und Entladen unter Vakuum.

Bei der zeitlich getrennten ALD dürfen die Reaktanden nur nacheinander eintreffen. Schnelle Ventile begrenzen die Pulse. Kurze Leitungen mit kleinem Totvolumen lassen sich leichter spülen. Strömt nach dem Schließen noch Gas aus einem Seitenarm nach, kann es bereits auf den zweiten Reaktanden treffen.

## 04 Physikalische und chemische Grundlagen

### 4.1 Von Adsorption und Diffusion zur zusammenhängenden Schicht

Ein auftreffendes Atom kann abprallen oder adsorbiert werden. Durch thermische Bewegung kann es zum nächsten Platz springen oder wieder desorbieren. Mehrere Atome können einen stabilen Keim bilden. Weitere Atome lagern sich an die Inseln an. Sobald sich die Inseln berühren, kann schon ein durchgehender Strompfad entstehen, obwohl große Teile des Substrats noch frei liegen.

<figure><a href="/images/semiconductor-thin-films/islands.svg" style="display:block"><img src="/images/semiconductor-thin-films/islands.svg" width="760" height="253" alt="Draufsicht auf isolierte Metallinseln, den ersten Strompfad und eine geschlossene Schicht" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 5</strong>　Inselförmiges Metallwachstum von oben. In B sind die Elektroden verbunden, graues Substrat liegt noch frei. Erst in C ist die Fläche geschlossen. <a href="https://www.mdpi.com/2079-4991/10/11/2225" hreflang="en">Colin et al. · Nanomaterials</a></figcaption></figure>

Bedeckt das Metall die halbe Fläche mit durchschnittlich 2 nm, ergibt das Volumen geteilt durch die Gesamtfläche eine äquivalente Dicke von 1 nm. Eine überall 1 nm dicke Schicht ergäbe denselben Wert. Bei einer Diffusionsbarriere ist schon eine einzelne Pore von Interesse.

### 4.2 Wann Stofftransport oder Oberflächenreaktion das Wachstum begrenzt

Für die thermische CVD auf einem ebenen Wafer nehmen wir einen einzigen limitierenden Reaktanden, eine Oberflächenreaktion erster Ordnung und keine Gasphasenreaktion in der Grenzschicht an. Im stationären Zustand ist der Nettostoffstrom zur Oberfläche je Flächeneinheit gleich dem dortigen Verbrauch. Damit lässt sich die schwer messbare Oberflächenkonzentration eliminieren.

$$
J=h_g(C_g-C_s)=k_s C_s
$$

$$
J=\frac{h_g k_s}{h_g+k_s}\,C_g
$$

$C_g$ und $C_s$ sind die Konzentrationen im Gasstrom und unmittelbar an der Oberfläche in mol/m³. Der Stoffübergangskoeffizient $h_g$ und die Geschwindigkeitskonstante der Oberflächenreaktion $k_s$ haben beide die Einheit m/s. $J$ ist die verbrauchte Stoffmenge je Fläche und Zeit in mol·m⁻²·s⁻¹. Für die Umrechnung in Schichtdicke pro Sekunde braucht man noch die Stöchiometrie und die Schichtdichte.

Ist $k_s$ viel kleiner als $h_g$, kommt die Oberflächenreaktion kaum nach. Dann wirkt eine Temperaturerhöhung oft gut. Ist $k_s$ viel größer als $h_g$, wartet die Oberfläche auf Nachschub. Weiteres Heizen bringt wenig. Nun lohnt sich ein Blick auf Strömung und Konzentration. Dieses [einfache Modell](https://cns1.rc.fas.harvard.edu/facilities/docs/Chemical%20Vapor%20Deposition%20by%20LX.pdf#page=5) beschreibt die beiden Grenzfälle. Bei tiefen Löchern und sättigenden ALD-Reaktionen sind zusätzlich der Transport ins Loch und die freien Reaktionsplätze zu berücksichtigen.

### 4.3 Freie Weglänge und Abschattung am Lochrand

Im Hartkugelmodell für ein verdünntes Gas einer Sorte ist die mittlere freie Weglänge $\lambda$ proportional zur absoluten Temperatur und umgekehrt proportional zum Druck. Bei konstanter Temperatur verdoppelt sie sich, wenn der Druck halbiert wird. Weniger Stöße erhalten die Flugrichtung gesputterter Teilchen. Welche Richtungen nützen, entscheidet die Öffnung.

Vom Mittelpunkt des Bodens eines zylindrischen Lochs der Tiefe $H$ und des Durchmessers $W$ aus beträgt der halbe Öffnungswinkel $\arctan(W/2H)$. Bei einem Aspektverhältnis von 10 zu 1 endet die freie Sicht bereits rund 2,9° neben der Senkrechten. Diese Grenze gilt für geradlinige Bahnen. Gasmoleküle können die Wand nach dem Auftreffen wieder verlassen. Ihre Eindringtiefe hängt auch davon ab, mit welcher Wahrscheinlichkeit sie bei jedem Wandkontakt verbraucht werden.

<div id="wie-sich-bei-der-atomlagenabscheidung-die-schichtdicke-steuern-lässt" aria-hidden="true"></div>

### 4.4 Wie selbstbegrenzende Reaktionen die ALD-Schichtdicke bestimmen

Bei der herkömmlichen thermischen CVD kann man zwei Ausgangsstoffe gleichzeitig in die Reaktionskammer einleiten. Bei der ALD führt man sie üblicherweise getrennt zu und spült die Kammer dazwischen gründlich durch. Nehmen wir als Beispiel die Ausgangsstoffe A und B. Ein Abscheidezyklus umfasst dann vier Schritte.

1. Man leitet A ein. Die Moleküle von A binden sich an die Stellen der Waferoberfläche, mit denen sie reagieren können. Sind alle diese Stellen besetzt, lagert sich selbst bei weiterer Zufuhr von A kaum noch eine zusätzliche Schicht an.
2. Man leitet ein Inertgas ein, das die Reste von A und die Nebenprodukte der Reaktion aus der Kammer spült.
3. Man leitet B ein. B reagiert mit dem auf der Oberfläche verbliebenen Material. Dabei entsteht die gewünschte Schicht und zugleich eine neue Oberfläche für die Reaktion im nächsten Zyklus.
4. Man spült erneut mit Inertgas, um überschüssiges B und die Nebenprodukte zu entfernen. Dann beginnt der nächste Zyklus.

Im ersten Schritt kommt die Reaktion an der Oberfläche von selbst zum Stillstand, obwohl weiter Ausgangsstoff zugeführt wird. Das meint man mit „selbstlimitierend“. Lässt man beide Oberflächenreaktionen bis zur Sättigung ablaufen, nimmt die Schichtdicke mit jedem Zyklus um etwa denselben Betrag zu. Misst man, wie viel pro Zyklus ungefähr hinzukommt, und legt danach die Zahl der Zyklen fest, kann man die Schichtdicke auf atomarer Skala steuern. Ein Punkt wird hier leicht missverstanden. Auch wenn die Reaktion die Sättigung erreicht, ist damit noch lange nicht gesagt, dass in jedem Zyklus genau eine vollständige Atomlage entsteht.

<figure><a href="/images/semiconductor-thin-films/ald-cycle.svg" style="display:block"><img src="/images/semiconductor-thin-films/ald-cycle.svg" width="760" height="352" alt="Zwei Gasimpulse und zwei Spülschritte in einem ALD-Zyklus" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 6</strong>　Gold markiert die von A besetzten Plätze, Blau die Oberfläche nach der Reaktion mit B. In den Schritten 2 und 4 spült Argon die Kammer. Die Punkte stehen für Reaktionsplätze. Pro Zyklus muss keine vollständige Atomlage entstehen. <a href="/images/semiconductor-thin-films/source-p20.png" hreflang="zh">Originalabbildung (Chinesisch)</a></figcaption></figure>

Ein Beispiel ist [Aluminiumoxid aus Trimethylaluminium und Wasser](https://web.mit.edu/scholvin/www/mq753/Documents/SOP.ALD-EML.pdf#page=6). Trimethylaluminium reagiert mit Hydroxylgruppen an der Oberfläche. Methan entweicht, methylhaltige Aluminiumspezies bleiben gebunden. Nach dem Spülen reagiert Wasser mit den Methylgruppen. Wieder entsteht Methan, und es bilden sich neue Hydroxylgruppen. Das Spülen entfernt überschüssige Gase und Nebenprodukte. Die chemisch gebundenen Spezies bleiben zurück.

Im stabilen Wachstumsbereich entspricht der Dickenzuwachs ungefähr der Zyklenzahl mal dem Wachstum pro Zyklus (GPC). Bei angenommenen 0,1 nm pro Zyklus braucht man für weitere 5 nm genau 50 Zyklen. Bei jeweils zwei Sekunden entfallen schon 100 Sekunden auf Dosieren und Spülen. Auf einem anderen Untergrund können die ersten Zyklen noch der Keimbildung dienen. Dann greift diese Rechnung zu kurz.

## 05 Ablauf vom Eingang bis zur Freigabe

<div id="welche-kammern-durchläuft-der-wafer-vor-der-wolframabscheidung" aria-hidden="true"></div>

### 5.1 Beladen, Kontaktreinigung und Auskleidung für Wolframkontakte

Wir verfolgen einen Wafer nach Kontaktlochätzung, Lackentfernung und Reinigung. Zuerst prüft man Öffnungsweite, Tiefe und ob die Ätzung die vorgesehene Oberfläche erreicht hat. Isolierende Ätzreste am Boden können den Stromfluss selbst bei vollständig gefülltem Loch unterbrechen.

Bei einem klassischen Wolframprozess übernehmen Sputtermodule die Vorreinigung und die Abscheidung von Ti und TiN. Für Wolfram folgt eine CVD-Kammer. Zum Schutz der frisch gereinigten Oberfläche sind die Module in einer Verbundanlage (Cluster Tool) über eine gemeinsame Vakuumtransferkammer verbunden.

Zuerst gelangt der Wafer in eine Kammer zum Sputterätzen. Der Hochfrequenzgenerator ist auf der Waferseite angeschlossen. Ionen bombardieren den Boden des Kontaktlochs und tragen die Oxidschicht ab, die sich auf der Oberfläche des Diffusionsgebiets im Silizium von selbst gebildet hat. Das senkt den Kontaktwiderstand. Diesen Schritt nennt man Rücksputtern. Anschließend durchläuft der Wafer zwei Sputterkammern, in denen man zuerst Ti und dann TiN abscheidet. Zum Schluss gelangt er zur Wolframabscheidung in die W-CVD-Kammer. Der gesamte Transport findet im Vakuum statt. So kommt die frisch gereinigte Oberfläche zwischen den Prozessschritten nicht wieder mit Luft in Berührung.

<figure><a href="/images/semiconductor-thin-films/handoff.svg" style="display:block"><img src="/images/semiconductor-thin-films/handoff.svg" width="760" height="385" alt="Schleuse und vier Prozesskammern an einer Vakuumtransferkammer, danach separate CMP" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 7</strong>　Die Zahlen geben die Reihenfolge an. Der Wafer passiert die Schleuse in beiden Richtungen. Der Roboter bedient die Kammern für Ar⁺-Reinigung, Ti, TiN und W. Die CMP rechts erfolgt in einer separaten Anlage.</figcaption></figure>

<div id="die-naht-in-der-mitte-des-wolframpfropfens" aria-hidden="true"></div>

### 5.2 Keimbildung, Wolframfüllung und Ende der Abscheidung

Bei einem herkömmlichen Kaltwand-CVD-Prozess für einzelne Wafer reduziert zunächst Silan das Wolframhexafluorid (WF₆). Auf der Auskleidung entsteht eine dünne Wolframkeimschicht. Danach reduziert Wasserstoff das WF₆ für das weitere Wachstum. Metall wächst an der Öffnung, an den Wänden, am Boden und auf der ebenen Fläche.

Bei der Wolframabscheidung gelangen die Prozessgase gelegentlich um den Waferrand herum auf die Rückseite. Wolfram, das dort wächst, haftet schlecht. Abgelöste Partikel beeinträchtigen die Ausbeute und können mit dem Waferträger zu anderen Anlagen gelangen. Deshalb drückt die Anlage einen Metallring auf den Waferrand und bläst gleichzeitig durch einen Spalt auf der Rückseite Inertgas nach außen. Das hält die Prozessgase von der Rückseite fern.

Angenommen, die Anlage beendet die Abscheidung zeitgesteuert. Man stoppt zunächst Testwafer mit gleichem Layout nach unterschiedlichen Zeiten. Querschnitte der schwierigsten Löcher zeigen, wann die Füllung ausreicht und genug Überstand zum Polieren bleibt. In der Fertigung sperrt man nach der qualifizierten Zeit die Reaktanden ab, spült und pumpt ab. Sobald Druck und Temperatur den Transfer zulassen, wird ausgeschleust. Die Uhr bestätigt allein den Ablauf des Programms.

### 5.3 Polieren, Querschliff und elektrische Freigabe

Die chemisch-mechanische Planarisierung (CMP) verbindet chemische Reaktionen mit mechanischem Polieren. Dabei werden erst das überschüssige Wolfram und dann Ti/TiN auf der ebenen Fläche entfernt, bis das Dielektrikum freiliegt. Nach dem Reinigen und Trocknen prüft man auf Metallreste und zu tief abgetragene Kontakte. Im Mittelschnitt erkennt man oft eine feine Naht, an der die Wachstumsfronten aufeinandertrafen. Bei einem Hohlraum fehlt Metall in einem ganzen Volumen.

<figure><a href="/images/semiconductor-thin-films/tungsten-plug.svg" style="display:block"><img src="/images/semiconductor-thin-films/tungsten-plug.svg" width="760" height="296" alt="Flächig abgeschiedenes Wolfram und der Kontakt nach dem Polieren" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 8</strong>　Blau kennzeichnet die Ti/TiN-Schicht. An den roten Nähten treffen die von den Wänden und vom Boden her wachsenden Wolframschichten aufeinander. Die Nähte bleiben nach dem Polieren im Kontakt. <a href="/images/semiconductor-thin-films/source-p10.png" hreflang="zh">Originalabbildung (Chinesisch)</a></figcaption></figure>

Bei ebenen Schichten mit geeignetem optischem Modell lässt sich die Dicke durch [Ellipsometrie](https://nano.nau.edu/knowledge-base/techniques/spectroscopic-ellipsometry/) aus der Polarisationsänderung des reflektierten Lichts bestimmen. Ein Hohlraum unter undurchsichtigem Wolfram bleibt dabei verborgen. Für Qualifikation oder Fehleranalyse legt man an einer Probe mit dem fokussierten Ionenstrahl einen Querschnitt frei und untersucht Boden, Wände und Naht im Rasterelektronenmikroskop. [Wolframkontakte und Politur im Querschnitt](https://web.stanford.edu/class/ee311/NOTES/Deposition_Planarization.pdf#page=26)

Nach bestandener Oberflächenprüfung geht der Wafer zur ersten Verdrahtungsebene. Sobald auch die Testleitungen vorliegen, misst man an einer [Reihenschaltung vieler Kontakte](https://fabweb.ece.illinois.edu/lab/devices/contacts.aspx). Eine Unterbrechung oder ein ungewöhnlich hoher Widerstand verlangt eine Ursachenanalyse. Zum Gesamtwiderstand tragen auch die Verbindungsstücke bei. Daraus allein lässt sich kein Hohlraum in einem bestimmten Kontakt lokalisieren. Eine Kelvin-Vierleitermessung am Einzelkontakt und der Vergleich mit Querschnitten grenzen die Ursache ein.

<div id="warum-ätzt-man-für-kupferleiterbahnen-zuerst-gräben-und-füllt-sie-dann-mit-metall" aria-hidden="true"></div>

### 5.4 Dual-Damascene-Prozess und elektrochemische Kupferabscheidung

Für eine Aluminiumverdrahtung trägt man zunächst eine durchgehende Aluminiumschicht auf, deckt die späteren Leiterbahnen mit Fotolack ab und ätzt das umliegende Aluminium weg. Je schmaler die Leiterbahnen werden, desto höher wird ihr Widerstand und desto länger sind die Signale auf den Verbindungsleitungen unterwegs. Der Wechsel zum besser leitenden Kupfer senkt den Widerstand, bringt aber ein Problem bei der Verarbeitung mit sich. Aus Kupfer lassen sich feine Leiterbahnen viel schwerer durch Trockenätzen herausarbeiten als aus Aluminium.

Also zog man den Ätzschritt vor. Zuerst ätzt man in die Isolierschicht die Gräben für die Leiterbahnen und die Löcher für die Durchkontaktierungen (Vias) zwischen den Ebenen. Dann bringt man eine Sperrschicht auf und sputtert darauf eine einige zehn Nanometer dicke Keimschicht aus Kupfer. Diese dünne Kupferschicht verbindet die zu beschichtenden Flächen elektrisch miteinander. Schließt man sie an eine Stromquelle an, kann man in einem Galvanikbad mit Kupfersulfat und Zusätzen weiteres Kupfer abscheiden. Die elektrolytische Abscheidung ist schneller als die stromlose chemische Abscheidung und eignet sich gut zum Füllen der Gräben und Vias.

In einer Anlage zur Strahlgalvanik dient der Wafer als Kathode. Mit der zu beschichtenden Seite nach unten liegt er auf der Öffnung eines becherförmigen Gefäßes und dreht sich langsam. Am Boden des Gefäßes sitzt eine netzförmige Anode. Der Elektrolyt strömt von unten gegen den Wafer. Wie schnell die Kupferschicht wächst, hängt von der Stromstärke, der Konzentration des Elektrolyten und seiner Temperatur ab. Sobald die Abscheiderate stabil ist, lässt sich die Schichtdicke über die Galvanisierzeit steuern.

<figure><a href="/images/semiconductor-thin-films/ec-cell.svg" style="display:block"><img src="/images/semiconductor-thin-films/ec-cell.svg" width="760" height="392" alt="Galvanikzelle mit nach unten gerichtetem Wafer, Kupferanode, Stromzuführung und Badströmung" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 9</strong>　In diesem Beispiel ist die Kupferanode löslich. Die blaue Leitung kontaktiert die Keimschicht am Rand, die rote die Anode. Blaue Pfeile zeigen die Strömung, braune den Transport der Kupferionen. Membran und äußerer Kreislauf sind weggelassen. <a href="https://classone.com/wp-content/uploads/PAN100-ECD-Fundamentals-11.20.pdf#page=2" hreflang="en">ClassOne · Fig. 2</a></figcaption></figure>

An der Kathode läuft die Reaktion Cu²⁺ + 2e⁻ → Cu ab. Das Bad liefert Ionen, die Stromquelle liefert Elektronen über Randkontakte und Keimschicht. Trennt eine Unterbrechung an der Wand ein Stück der Keimschicht elektrisch ab, kommt die galvanische Abscheidung dort selbst bei guter Benetzung zum Erliegen.

Der Wafer kommt trocken in die Anlage und muss sie auch trocken wieder verlassen, wenn er an den nächsten Prozessschritt übergeben wird. Damit das Prinzip „trocken rein, trocken raus“ funktioniert, braucht man neben dem Galvanikbad noch Kammern zum Spülen und Trocknen. Den verbrauchten Elektrolyten sammelt man getrennt. Seine Bestandteile lassen sich beispielsweise durch Destillation zurückgewinnen. Das verbleibende Abwasser gelangt anschließend in die werkseigene Abwasserbehandlung.

Zum Schluss poliert man die Oberfläche mit CMP. Sobald die Isolierschicht wieder freiliegt, bildet das Kupfer in den Gräben die waagerechten Leiterbahnen und das Kupfer in den Vias die senkrechten Kupferpfropfen. Beide entstehen in einem einzigen Füllschritt. Das ist das Dual-Damascene-Verfahren.

<figure><a href="/images/semiconductor-thin-films/dual-damascene.svg" style="display:block"><img src="/images/semiconductor-thin-films/dual-damascene.svg" width="760" height="285" alt="Ätzen, Kupferfüllung und Polieren beim Dual-Damascene-Verfahren" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 10</strong>　Zuerst entstehen Graben und Via. Es folgen Sperrschicht, Kupferkeimschicht und galvanische Füllung. Nach dem Polieren bis zur gestrichelten Linie sind Leiterbahn und Via miteinander verbunden.</figcaption></figure>

## 06 Technische Entwicklung und historische Wendepunkte

### 6.1 Vom Horizontalofen zum Vertikalofen

Bei der [feuchten thermischen Oxidation](https://www.utep.edu/engineering/nanomil/processes/oxidation_basics.html) kann der Wasserdampf durch Verbrennen von Wasserstoff in Sauerstoff entstehen. Er diffundiert durch das vorhandene Oxid zur Siliziumgrenzfläche. Die Gesamtreaktion lautet Si + 2H₂O → SiO₂ + 2H₂. Mit größerem Waferdurchmesser blieb die Chemie gleich, doch die Beladung musste sich ändern.

Für die herkömmliche thermische Oxidation genügt Atmosphärendruck. Damit entfällt die Vakuumanlage. Will man sehr dicke Oxidschichten wachsen lassen, verwendet man gelegentlich auch einen Hochdruckofen. Pro Ofencharge lassen sich in der Regel 50 bis 100 Wafer in einem einzigen Quarzboot unterbringen.

Solange die Wafer noch klein waren, schob das Bedienpersonal das Quarzboot von einem Ende her in den Horizontalofen. Als sich Wafer mit 200 mm Durchmesser immer mehr durchsetzten, brauchte man für das waagerechte Ofenrohr samt Be- und Entladevorrichtung eine lange Stellfläche. Auch das Be- und Entladen ließ sich nur schwer automatisieren. Beim Vertikalofen steht das Ofenrohr senkrecht. Das Quarzboot wird automatisch von unten hineingefahren und wieder abgesenkt. Das spart Stellfläche, dafür braucht man über dem Ofen genügend Platz. In manchen Waferfabriken richtet sich sogar die Geschosshöhe des Reinraums danach, wie hoch die Vertikalöfen sind.

<div id="isolierschichten-auf-aluminiumleiterbahnen-abscheiden" aria-hidden="true"></div>

### 6.2 Niedertemperatur- und Plasmaprozesse über Aluminium

Bei einigen herkömmlichen Verfahren eignet sich der Temperaturbereich von 550 bis 800 °C, um mittels Niederdruck-CVD relativ dichte Siliziumoxidschichten abzuscheiden. Häufige Ausgangsstoffe sind Dichlorsilan (SiH₂Cl₂) und Distickstoffmonoxid (N₂O). Sobald die Aluminiumverdrahtung fertig ist, muss man bei den folgenden Abscheideschritten oft unter 450 °C bleiben. Dann kann man mit Silan (SiH₄) und Sauerstoff (O₂) bei Atmosphärendruck und niedriger Temperatur eine Siliziumoxidschicht abscheiden.

Sind die Aluminiumleiterbahnen fertig, überzieht man die Chipoberfläche noch mit einer Passivierungsschicht aus Siliziumnitrid, um die darunterliegenden Bauelemente und Leiterbahnen zu schützen. Das zuvor beschriebene Verfahren zur Siliziumnitridabscheidung erfordert Temperaturen von 700 bis 800 °C. Das hält die Aluminiumverdrahtung nicht aus. Senkt man bei der thermischen CVD unter Atmosphärendruck die Temperatur auf etwa 400 °C, lassen sich Silan und Ammoniak allein durch Erhitzen nur schwer in ausreichendem Maß zur Reaktion bringen. Entsprechend schwierig ist es, eine wasserstoffhaltige Siliziumnitridschicht zu erhalten, die den Anforderungen an die Passivierung genügt.

In den 1980er-Jahren setzte sich für diesen Schritt nach und nach die plasmaunterstützte chemische Gasphasenabscheidung (PE-CVD) durch, obwohl man befürchtete, das Plasma könnte die Bauelemente schädigen. In einer typischen Anlage erzeugt ein Hochfrequenzgenerator mit einer Frequenz von 13,56 MHz das Plasma. Elektronen nehmen im elektrischen Feld Energie auf, stoßen mit Silan- und Ammoniakmolekülen zusammen und spalten sie in reaktionsfreudige Gruppen auf. Dadurch muss man den Wafer selbst nicht mehr so stark erhitzen.

Bei den verbreiteten kapazitiv gekoppelten Parallelplattenanlagen sitzt oben ein Gasverteiler mit vielen kleinen Öffnungen, unten der Substrathalter mit dem Wafer. Bei einer frühen Schaltung mit anodischer Kopplung diente der Gasverteiler als Kathode und der Substrathalter als Anode. Später setzte man solche Anlagen auch zur Abscheidung von dielektrischen Schichten mit niedriger Dielektrizitätskonstante (low-k) ein.

Diese Temperaturen gelten für die genannten Materialien und Reaktionen. Vor der Metallisierung bleibt der Heißwandofen wegen seiner Chargengröße attraktiv. Über Aluminium kann das eingesparte Wärmebudget zusätzliche Prüfungen auf Plasmaschäden erfordern.

### 6.3 Von Aufdampfen und Sputtern zur flächigen Wolframabscheidung

Für Wolfram steht mit Wolframhexafluorid ein gasförmiger Ausgangsstoff zur Verfügung. Für viele andere Metalle ist es dagegen schwierig, einen geeigneten Precursor zu finden. Gemeint ist ein Ausgangsstoff, den man leicht in die Reaktionskammer leiten kann und der sich bei den zulässigen Temperaturen zersetzt oder so reagiert, dass das gewünschte Metall zurückbleibt. Früher stellte man Metallleiterbahnen häufig durch physikalische Gasphasenabscheidung (PVD) her. Das gebräuchlichste Verfahren war das Sputtern.

Zu Zeiten der 3-Zoll- und 4-Zoll-Wafer arbeitete man sowohl mit thermischem Verdampfen als auch mit Elektronenstrahlverdampfen. Metalle mit hohem Schmelzpunkt lassen sich nur schwer thermisch verdampfen. Hinzu kommt, dass die Verdampfungsquelle annähernd eine Punktquelle ist. Je größer der Waferdurchmesser, desto schwieriger wird es, in der Mitte und am Rand gleich viel Metall abzuscheiden. Für die mehrlagige Metallverdrahtung auf großen Wafern setzte man später überwiegend Einzelwafer-Sputteranlagen ein. Mehrere Sputterkammern können sich ein Transfersystem teilen.

Als die Transistoren Mitte der 1980er-Jahre immer kleiner wurden, bereitete der elektrische Widerstand der Polysiliziumgates zunehmend Probleme. Eine der frühen Anwendungen der Metall-CVD bestand darin, auf dem Polysilizium noch eine Schicht Wolframsilizid (WSi₂) abzuscheiden. So entstand ein zweischichtiges Gate mit geringerem Widerstand. Eine weitere Verwendung für Wolfram sieht man, wenn man den Chip aufschneidet.

In den 1990er-Jahren erprobte man die selektive Abscheidung. Das Wolfram sollte nur in den Kontaktlöchern wachsen. So blieb die Waferoberfläche auch dann noch sauber, wenn die Löcher vollständig gefüllt waren. In der Serienfertigung war es allerdings schwierig, diese Selektivität bei jedem einzelnen Wafer aufrechtzuerhalten.

Die später weit verbreitete flächige Wolframabscheidung (Blanket W) verlagerte einen Teil der Aufgabe in den nächsten Prozessschritt. Wolfram durfte auch auf dem Dielektrikum wachsen und wurde dort durch W-CMP wieder entfernt. So musste die Fläche während der gesamten Füllung nicht mehr frei von Wolfram bleiben. Dafür musste man zusätzliches Metall abscheiden und abtragen und die Vertiefung der Kontakte beim Polieren begrenzen.

<div id="isolierschichten-wie-fotolack-auftragen" aria-hidden="true"></div>

### 6.4 Rotationsbeschichtung und scannender Auftrag

Neben der Galvanik gibt es in der Waferfabrik ein weiteres gängiges Verfahren, um Schichten aus der flüssigen Phase herzustellen. Löst man ein Isoliermaterial in einem organischen Lösungsmittel, kann man es wie Fotolack auf den Wafer auftragen. Zuerst fixiert man den Wafer auf einem Vakuumspannteller, tropft die Beschichtungslösung in die Mitte und versetzt den Wafer dann in schnelle Drehung. Die Flüssigkeit breitet sich nach außen aus und hinterlässt eine dünne Schicht. Anschließend erhitzt man den Wafer auf 300 bis 400 °C, um das Lösungsmittel auszutreiben und die Schicht auszuhärten. Dieses Verfahren zum Aufschleudern von Dielektrika (SOD) eignet sich für Siliziumoxidschichten ebenso wie für low-k-Schichten und dünne Schichten mit ultraniedriger Dielektrizitätskonstante (ULK).

Anlagen zur Rotationsbeschichtung sind einfach aufgebaut und relativ kostengünstig. Welche Materialien sich verwenden lassen, hängt davon ab, ob man aus ihnen eine geeignete Beschichtungslösung herstellen kann. Manche aufgeschleuderten Schichten sind zudem weniger stabil als thermisch gewachsene Oxidschichten oder durch thermische CVD abgeschiedene Schichten.

Beim Aufschleudern fliegt der größte Teil der Flüssigkeit letztlich über den Waferrand hinaus. Ausgerechnet an der etwas rauen Fase am Rand bleibt aber oft ein Ring aus Flüssigkeit zurück. Ein Teil der Flüssigkeit gelangt sogar auf die Rückseite. Deshalb sieht man an Rotationsbeschichtern oft zwei Gruppen von Spüldüsen. Die eine ist auf den Rand gerichtet, die andere auf die Rückseite.

Bei den hohen Preisen für die Beschichtungslösung ist es schade um jeden Tropfen, der vom Wafer geschleudert wird. Bei der Scanbeschichtung fahren stattdessen mehrere Düsen über den Wafer und tragen die Lösung genau dort auf, wo sie gerade vorbeikommen. Das spart beträchtliche Mengen an Beschichtungslösung. Für das Spülen von Rand und Rückseite, das sich bei der schnellen Drehung des Wafers gleich miterledigen ließ, muss man bei solchen Anlagen allerdings eine andere Lösung finden.

<div id="iii-die-schichten-unter-dem-gate-und-die-mechanischen-spannungen-im-kanal" aria-hidden="true"></div>

<div id="warum-die-isolierschicht-am-gate-wieder-etwas-dicker-wird" aria-hidden="true"></div>

### 6.5 Von Siliziumdioxid zu High-k-Gatedielektrika

Wie schon erwähnt, lag bei frühen Transistoren zwischen Gate und Kanal eine Schicht aus Siliziumdioxid. Durch diese Schicht hindurch steuert das Gate die Ladung im Kanal. Mit den Transistoren wurden auch die Gates kürzer. Damit das Gate den Kanal weiterhin wirksam steuern konnte, machte man die Siliziumdioxidschicht immer dünner. Wird die Isolierschicht dünn genug, können Elektronen sie durch den quantenmechanischen Tunneleffekt durchqueren. Dann steigt der Leckstrom am Gate stark an.

Stellt man sich Gate und Kanal als die beiden Platten eines Kondensators vor, wird klar, worauf es bei der Materialwahl ankommt. Bei gleicher Plattenfläche ist die Kapazität umso größer, je dünner die Isolierschicht ist. Die Kapazität lässt sich aber auch erhöhen, indem man ein Material mit höherer Dielektrizitätskonstante wählt.

Siliziumdioxid (SiO₂) hat eine relative Permittivität k von etwa 4. Verwendet man stattdessen ein Material mit einem k-Wert über 10, ein sogenanntes High-k-Material, kann die Schicht bei gleicher Kapazität etwas dicker ausfallen. Dann tunneln die Elektronen nicht mehr so leicht hindurch.

In direktem Kontakt mit einkristallinem Silizium bilden viele High-k-Materialien allerdings eine weniger stabile Grenzfläche als SiO₂. In der Fertigung bleibt deshalb oft eine sehr dünne SiO₂-Schicht auf der Siliziumoberfläche. Darauf lässt man die High-k-Schicht aufwachsen. HfSiO(N)/SiO₂ und HfAlO(N)/SiO₂ sind zwei Beispiele für solche Schichtstapel.

Das gesamte Gatedielektrikum ist nur wenige Nanometer dick und besteht dabei aus mehreren Schichten unterschiedlicher Materialien. Schon eine kleine Abweichung in der Dicke einer einzigen Schicht kann die Eigenschaften des Bauelements beeinflussen. Hier bewährt sich die Atomlagenabscheidung (ALD), die es schon seit den 1970er-Jahren gibt.

Selbst wenn die Schicht nur ein wenig wachsen soll, muss man zweimal einen Ausgangsstoff zuführen und zweimal spülen. Dicke Schichten herzustellen dauert so recht lange. Die ALD lohnt sich daher vor allem für sehr dünne Schichten wie High-k-Gatedielektrika, deren Dicke man sehr genau einhalten muss. Um in derselben Zeit mehr Wafer zu bearbeiten, können manche Semi-Batch-Anlagen 6 Wafer mit einem Durchmesser von jeweils 300 mm auf einmal aufnehmen. Auch für die Herstellung der ferromagnetischen Schichten in magnetoresistiven Speichern (MRAM) und der ferroelektrischen Schichten in ferroelektrischen Speichern (FeRAM) wird die ALD erprobt.

<div id="wie-siliziumgermanium-in-source-und-drain-wächst" aria-hidden="true"></div>

### 6.6 Siliziumgermanium-Epitaxie und Kanalverspannung

Damit die Ladungsträger den Kanal schneller durchqueren, kann man den Kanal verkürzen. Man kann aber auch dafür sorgen, dass sie sich bei gleichem elektrischem Feld schneller bewegen. Ihre Beweglichkeit lässt sich über den Abstand der Atome im Siliziumgitter beeinflussen. Für die Herstellung von Transistoren mit verspanntem Silizium verwendet man häufig den Epitaxiereaktor (Epi), eine Anlage, die es schon sehr lange gibt.

Lässt man auf einkristallinem Silizium eine weitere Siliziumschicht wachsen, ordnen sich die hinzukommenden Atome nach dem Gitter der darunterliegenden Schicht an. So wächst der Einkristall weiter. Das nennt man Homoepitaxie. Bei frühen Bipolartransistoren nutzte man eine epitaktische Siliziumschicht, um den Kollektorwiderstand zu senken. In frühen CMOS-Prozessen diente sie auch dazu, den Latch-up-Effekt zu unterdrücken und so die Gefahr zu verringern, dass sich im Bauelement unbeabsichtigt leitende Pfade bilden.

Manche Prozesse zur Siliziumepitaxie laufen bei Temperaturen über 1.000 °C ab. Als die Wafer noch klein waren, gab es für die chargenweise Epitaxie sowohl Glockenreaktoren mit Drehteller als auch zylindrische Reaktoren. Häufig heizte man sie mit Induktionsspulen. Mit der Verbreitung von Wafern mit 200 mm und 300 mm Durchmesser ging man überwiegend zu Anlagen über, die jeweils einen Wafer bearbeiten. Hochleistungslampen erhitzen ihn durch die Quarzwand der Kammer hindurch.

Um das Silizium zu verspannen, kann man als Epitaxieschicht Siliziumgermanium (SiGe) wählen, dessen Gitterabstand größer ist als der von Silizium. Lässt man auf einem Kristall ein anderes Material so aufwachsen, dass es sich an dessen Gitter ausrichtet, spricht man von Heteroepitaxie.

Nehmen wir einen pMOS-Transistor als Beispiel. Auf der einen Seite des Kanals arbeitet man eine Vertiefung in den Sourcebereich ein, auf der anderen eine in den Drainbereich. In beiden Vertiefungen lässt man dann epitaktisch SiGe wachsen. Könnte sich das Siliziumgermanium mit seinem eigenen Gitterabstand anordnen, bräuchte es mehr Platz in der Breite. Auf beiden Seiten setzt ihm aber der umgebende Siliziumkristall Grenzen. So wird der dazwischenliegende Siliziumkanal zusammengedrückt. Diese Druckspannung verändert den Gitterabstand im Kanal und kann so die Beweglichkeit der Löcher erhöhen. Bei nMOS-Transistoren nutzt man dagegen häufig eine Zugspannung, um die Beweglichkeit der Elektronen zu erhöhen.

<figure><a href="/images/semiconductor-thin-films/sige-channel.svg" style="display:block"><img src="/images/semiconductor-thin-films/sige-channel.svg" width="760" height="304" alt="Druckspannung durch SiGe im pMOS-Transistor" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 11</strong>　SiGe in Source S und Drain D drückt den Siliziumkanal unter dem Gate G von beiden Seiten zusammen. Die roten Pfeile zeigen die Richtung der Kräfte.</figcaption></figure>

Mechanische Spannungen lassen sich auch von oben in den Kanal einleiten. Scheidet man über dem Kanal eine Siliziumnitridschicht (Si₃N₄) mit inneren Spannungen ab, wirken auch auf das Silizium darunter Kräfte. Dasselbe Siliziumnitrid, das uns vorhin zum Schutz der Aluminiumleiterbahnen diente, nutzen wir hier wegen seiner mechanischen Eigenschaften.

## 07 Fehleranalyse und technische Lösungen

<div id="warum-stellt-man-im-niederdruckofen-die-temperatur-oben-etwas-höher-ein" aria-hidden="true"></div>

### 7.1 Gasfluss und Temperatur am oberen Ende des Waferboots

Zurück zum vertikalen Niederdruckofen. Trägt man die mittlere Schichtdicke jedes Wafers gegen seine Position im Boot auf und werden die Schichten nach oben hin dünner, lohnt es sich, dem Gasstrom vom unteren Einlass aus zu folgen.

Bei dieser Strömungsrichtung kommen die untersten Wafer zuerst mit den frischen Ausgangsstoffen in Berührung. Auf dem Weg nach oben werden laufend Ausgangsstoffe verbraucht, sodass ihre Konzentration ganz oben schon niedriger ist. Wäre das Ofenrohr auf ganzer Länge gleich heiß, würden die Schichten auf den oberen Wafern einer Charge tendenziell dünner als auf den unteren.

Eine zu kühle obere Zone kann dieselbe Kurve ergeben. Zuerst prüft man das Temperaturprofil bei beladenem Ofen. Dann variiert man bei gleicher Temperatur, gleichem Druck und gleicher Beladung die Zufuhr und vergleicht das Dickenverhältnis oben zu unten. Holen die oberen Wafer bei stärkerer Zufuhr auf, spricht das für eine Verarmung des Gasstroms.

Eine Zonenheizung bietet nur dann genügend Spielraum, wenn die lokale Wachstumsrate noch auf die Temperatur reagiert.

In der Praxis kann man die Temperatur in der oberen Heizzone etwas höher einstellen. Dort stehen zwar weniger Ausgangsstoffe zur Verfügung, dafür läuft die Reaktion etwas schneller ab. Stimmt man die Temperaturen der einzelnen Zonen aufeinander ab, gleichen sich die Schichtdicken innerhalb einer Charge an.

<figure><a href="/images/semiconductor-thin-films/lp-cvd.svg" style="display:block"><img src="/images/semiconductor-thin-films/lp-cvd.svg" width="760" height="380" alt="Gasströmung und Heizzonen im senkrechten Niederdruckofen" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 12</strong>　Das Gas steigt im Innenrohr auf und strömt im Zwischenraum zurück. Oben ist die Konzentration C₂ geringer als unten bei C₁. Eine höhere Temperatur T₂ kann das ausgleichen. <a href="/images/semiconductor-thin-films/source-p9.png" hreflang="zh">Originalabbildung (Chinesisch)</a></figcaption></figure>

Ändert zusätzliches Heizen kaum etwas, prüft man die Gasverteilung oder belädt das Boot schwächer. Weniger Wafer kosten Durchsatz, mehr Wärme beansprucht das Temperaturbudget. Bei der Nachmessung zählen sowohl die Unterschiede zwischen den Wafern als auch die Verteilung von der Mitte zum Rand.

<div id="erreicht-das-gesputterte-metall-den-lochboden" aria-hidden="true"></div>

### 7.2 Zu wenig Material am Lochboden durch Abschattung oder zu geringe Dosis

Die Metallatome verlassen die Targetoberfläche in alle möglichen Richtungen. Bei einem engen, tiefen Loch landen die meisten schräg einfliegenden Atome am Rand der Öffnung oder an der Seitenwand. Nur wenige erreichen den Boden. Ein früher Ansatz bestand darin, zwischen Target und Wafer einen wabenförmigen Kollimator einzubauen, der nur nahezu senkrecht einfallende Teilchen durchließ. Mit der Zeit lagerte sich das zurückgehaltene Metall auch in den kleinen Öffnungen des Kollimators ab und verengte sie immer weiter. Man musste ihn daher häufig ausbauen und reinigen oder ersetzen.

Beim Sputtern mit großem Abstand (Long Throw) rückt man Target und Wafer weiter auseinander. Stellen wir uns zwei Atome vor, die vom selben Punkt der Targetoberfläche aus in leicht unterschiedliche Richtungen fliegen. Je weiter sie fliegen, desto weiter liegen ihre Auftreffpunkte auseinander. Schräg fliegende Teilchen landen eher an der Kammerwand. Unter den Teilchen, die den Wafer erreichen, steigt damit der Anteil derer, die nahezu senkrecht auftreffen.

<figure><a href="/images/semiconductor-thin-films/sputtering.svg" style="display:block"><img src="/images/semiconductor-thin-films/sputtering.svg" width="760" height="348" alt="Kollimator und Long-Throw-Sputtern im Vergleich" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 13</strong>　Links hält ein Kollimator schräg fliegende Atome zurück. Rechts ist der Abstand zwischen Target und Wafer größer. Rote Bahnen erreichen den Wafer, gestrichelte enden am Kollimator oder an der Kammerwand.</figcaption></figure>

Man vergleicht gleich tiefe Löcher mit unterschiedlichen Öffnungen bei gleicher Schichtdicke auf der Ebene. Nimmt bei engerer Winkelverteilung die Dicke unten zu und an der Wand ab, geht der bessere Zugang zum Boden zulasten der Wandbedeckung. Auch die Zeit bis zur gleichen Dicke auf der Ebene zählt.

Bei ALD hält man Temperatur und Zyklenzahl konstant, spült ausreichend und verlängert die Einwirkzeit von A oder B getrennt. Wächst nur am Boden mehr Material, ist die Ebene bereits gesättigt, während unten noch der betreffende Reaktand fehlt. Hilft beides wenig, prüft man die ersten Zyklen auf einer ebenen Probe mit gleichem Oberflächenmaterial auf verzögerte Keimbildung.

Das erklärt auch, warum so viel Arbeit in die Auslegung der Gaseinlassdüsen von ALD-Anlagen fließt. In der Nähe des Einlasses kann die Reaktion schon abgeschlossen sein, während weiter entfernt oder am Boden tiefer Löcher womöglich noch zu wenig Ausgangsstoff angekommen ist. Schaltet man jetzt schon auf Spülen um, wird die Schicht ungleichmäßig dick. Die Anlagenhersteller simulieren die Gasströmung und den Wärmetransport, um zu vergleichen, wie sich das Gas bei unterschiedlichen Düsenformen verteilt. Das Ziel ist, dass die Reaktion möglichst auf allen Wafern einer Charge abgeschlossen ist, bevor die vorgesehene Zeit für die Gaszufuhr abläuft.

### 7.3 Warum unter einer geschlossenen Öffnung ein Hohlraum bleiben kann

Liegen zwei Leiterbahnen sehr eng beieinander, ergibt sich beim Füllen des schmalen Spalts ein weiteres Problem. Die Schicht wächst an beiden Seiten des Spalts. Wächst sie am Eingang zu schnell, treffen die beiden Seiten zuerst oben aufeinander. Von der Oberfläche her sieht es dann so aus, als sei der Spalt vollständig gefüllt. Erst im Querschnitt erkennt man den Hohlraum im Inneren.

In einem geraden, 20 nm breiten Graben bleibt bei einer Schichtdicke $t$ auf beiden Wänden eine Öffnung von $20\,\mathrm{nm}-2t$. Schließt sich der Eingang bei 10 nm je Seite, bleiben tiefer unten bei 5 nm je Seite noch 10 nm frei. Danach wächst nur noch außen Material. Selbst bei gleichmäßiger Bedeckung treffen die beiden Wachstumsfronten an einer Naht aufeinander.

Es gibt Anlagen für die CVD mit induktiv gekoppeltem Plasma (ICP-CVD), die schon während der Abscheidung an der Spaltöffnung wieder etwas Material abtragen. Eine außen um die Kammer gewickelte Hochfrequenzspule erzeugt ein dichtes Plasma, sodass sich das Dielektrikum rasch abscheidet. Eine zusätzliche Hochfrequenzvorspannung am Substrathalter lenkt Ionen auf den Wafer. Durch den Ionenbeschuss werden die Vorsprünge zu beiden Seiten der Spaltöffnung etwas abgetragen. Der Eingang bleibt so ein wenig länger offen, und der untere Teil des Spalts hat Zeit, sich vollständig zu füllen.

Zu starker Ionenbeschuss trägt auch die erwünschte Schicht ab. Bei verschiedenen Vorspannungen vergleicht man neben der Verschlussstelle die Nettowachstumsrate und Schäden an den unteren Schichten. Beim Verkupfern stellt sich eine weitere Frage. Kann die Füllung vom Boden her die Öffnung erreichen, bevor sie sich schließt?

### 7.4 Wie galvanisches Kupfer den Graben von unten füllt

Inhibitoren und Beschleuniger im Bad beeinflussen die lokale Abscheiderate. Am Eingang und an den Seiten soll Kupfer langsamer wachsen als am Boden. Um das zu überprüfen, unterbricht man die Abscheidung an gleich strukturierten Proben zu unterschiedlichen Zeiten und vergleicht die Lage der Wachstumsfront.

<figure><a href="/images/semiconductor-thin-films/ec-fill.svg" style="display:block"><img src="/images/semiconductor-thin-films/ec-fill.svg" width="760" height="488" alt="Zeitlicher Verlauf von vorzeitigem Verschluss und Kupferfüllung von unten" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 14</strong>　Zeilenweise von links nach rechts lesen. In A schließt sich die Öffnung zu früh. Rot umrandet ist der Hohlraum. In B steigt die Füllung vom Boden auf. Oben bleibt Kupfer zum Polieren. Braun steht für die Keimschicht, Gold für galvanisches Kupfer, rote Pfeile für die Wachstumsrichtung. <a href="https://classone.com/wp-content/uploads/Technical-Sheet-Copper-Damascene.pdf#page=1" hreflang="en">ClassOne · SEM</a> · <a href="https://www.nist.gov/publications/curvature-enhanced-adsorbate-coverage-mechanism-bottom-superfilling-and-bump-control" hreflang="en">NIST · Cu</a></figcaption></figure>

Bleibt dieselbe Stelle bereits im ersten Schnitt frei, prüft man zuerst die Durchgängigkeit der Keimschicht und die Benetzung. Ist anfangs überall Kupfer vorhanden, lohnt sich bei späterem Verschluss die Prüfung von Additiven und Stromverteilung. Zu vergleichen sind enge und weite Gräben, der Kupferüberstand und der [Widerstand von Via-Ketten](https://www.mdpi.com/2072-666X/11/1/32) nach Politur und Verdrahtung.

<div id="das-reinigungsproblem-bei-der-atmosphärendruck-cvd" aria-hidden="true"></div>

### 7.5 Wandbeläge und Reinigung bei Atmosphärendruck-CVD

Bei der Atmosphärendruck-CVD (AP-CVD) bringt man die Ausgangsstoffe durch Erhitzen zur Reaktion. Man braucht weder eine Vakuumpumpe noch einen Hochfrequenzgenerator und kann den Gasauslass an die Abluftanlage der Fabrik anschließen. Als man noch Wafer mit 125 mm Durchmesser (5 Zoll) verarbeitete, gab es eine Chargenanlage, in der das Gas senkrecht auf die Wafer strömte. Mit zunehmender Wafergröße verbreiteten sich horizontale Einzelwaferanlagen. Die Wafer liegen dabei flach auf den Trägern eines Förderbands, das sie mit gleichbleibender Geschwindigkeit einen nach dem anderen unter dem Gasverteiler hindurchführt.

Sobald ein Wafer die Reaktionszone verlässt, wächst seine Schicht nicht mehr weiter. Kammerwände, Träger und Gasauslass bleiben dagegen an Ort und Stelle. Mit jedem Wafer kann sich auch auf ihnen etwas mehr Oxid ablagern. Nach längerem Betrieb muss man all diese Stellen reinigen.

Solche Atmosphärendruckanlagen haben weder eine Vakuumpumpe noch eine Einrichtung zur Plasmaerzeugung. Deshalb lassen sich die Ablagerungen nur schwer direkt in der Kammer durch Plasmaätzen entfernen. Früher musste man die Anlage dazu oft stillsetzen und die Teile zur Reinigung ausbauen. Bei diesen Wartungsarbeiten kamen auch eigens für die Oxidentfernung mit Fluorwasserstoffdampf (HF) entwickelte Anlagen zum Einsatz.

Steigt die Partikelzahl mit der Zahl der Wafer seit der Reinigung und fällt danach wieder ab, zieht man die nächste Reinigung vor und prüft, ob sich der Verlauf wiederholt. Spitzen bei einem bestimmten Träger sprechen für eine Prüfung dieses Trägers. Zu häufiges Reinigen kostet Anlagenzeit. Zu lange Intervalle riskieren Partikel auf dem Wafer.

<div id="iv-transistoren-werden-gestapelt-metallleiterbahnen-rücken-enger-zusammen" aria-hidden="true"></div>

## 08 Forschungsstand und künftige Entwicklungen

### 8.1 Zusätzliche Flächen beim Übergang vom FinFET zum Rundum-Gate

Beim Finnen-Feldeffekttransistor (FinFET) ragt der Siliziumkanal wie eine schmale Finne in die Höhe. Das Gate umschließt ihn oben und an beiden Seiten. Beim Nanosheet-Transistor mit rundum geschlossenem Gate (Gate-All-Around, GAA) besteht der Kanal aus mehreren dünnen, übereinander angeordneten Blättchen. Das Gate muss nun auch in die Zwischenräume reichen, damit es jedes einzelne Blättchen von allen Seiten umschließt. Das Gatedielektrikum und das Metallgate, die man früher auf der Oberfläche des Siliziumwafers herstellte, müssen jetzt sogar die Unterseiten der freitragenden Blättchen bedecken.

<figure><a href="/images/semiconductor-thin-films/gaa-wrap.svg" style="display:block"><img src="/images/semiconductor-thin-films/gaa-wrap.svg" width="760" height="330" alt="Gate an drei Seiten einer Finne und rund um gestapelte Nanoblätter" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 15</strong>　Blick entlang des Kanals. Gold steht für das Gate-Metall G, Dunkelblau für das Gatedielektrikum, die Schraffur für Silizium. Rechts braucht auch die Unterseite jedes Blatts zuerst Dielektrikum und dann Metall. <a href="https://www.imec-int.com/en/imec-magazine/imec-magazine-december-2019/scaling-cmos-beyond-finfets-from-nanosheets-and-forksheets-to-cfets" hreflang="en">imec · FinFET / GAA</a></figcaption></figure>

Mit den 2-nm-Prozessen und Intel 18A halten GAA-Nanosheet-Transistoren Einzug in die Serienfertigung. Intel 18A nutzt zudem eine Technik zur rückseitigen Stromversorgung namens PowerVia. Ein Teil der Versorgungsleitungen wandert auf die Rückseite des Wafers und macht so auf der Vorderseite Platz für Signalleitungen.

Wenn man nun auch nMOS und pMOS übereinanderstapelt, wo führt man dann die Anschlüsse des unteren Transistors heraus? Und wie lässt sich das Gate des einen Transistors unabhängig vom Gate des anderen einstellen? Einige Versuche, die das belgische Forschungszentrum für Mikroelektronik imec 2025 und 2026 vorgestellt hat, veranschaulichen diese Fragen recht gut.

<div id="von-nanosheets-zu-übereinandergestapelten-transistoren" aria-hidden="true"></div>

### 8.2 Zellaufbau mit Outer-Wall-Forksheet und CFET

Schauen wir uns ein Transistorpaar in einer CMOS-Schaltung von oben an. Liegen nMOS und pMOS nebeneinander, muss man bei der Höhe der Standardzelle auch den Zwischenraum einplanen. Will man auf derselben Fläche mehr Standardzellen unterbringen, kann man diesen Abstand verkleinern oder einen der beiden Transistoren über den anderen setzen.

Auf der [Logik-Roadmap von imec für 2026](https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell) steht A14 bei 2028 und nutzt weiterhin GAA-Nanoblätter. Der Abstand kontaktierter Gates (CPP) beträgt 45 nm, die Zellhöhe rund 115 nm oder 5,5 Verdrahtungsspuren. A14 und A10 sind Knotennamen. Welche Abstände tatsächlich schrumpfen, erkennt man am Layout.

Bei der von imec auf dem VLSI-Symposium 2025 vorgestellten [Outer-Wall-Forksheet-Struktur](https://www.imec-int.com/en/articles/outer-wall-forksheet-bridge-nanosheet-and-cfet-device-architectures-logic-technology) liegt die dielektrische Wand an der Grenze benachbarter Standardzellen. So schrumpfen die p-p- und n-n-Abstände. Die Wand entsteht erst nach der Source-Drain-Epitaxie. Bis dahin dient ein durchgehender Siliziumsteg unter der vorgesehenen Wand als Keim für Siliziumgermanium. Source und Drain können so weiterhin den Kanal verspannen.

Eine andere Anordnung ist der komplementäre Feldeffekttransistor (CFET). Hier liegen nMOS und pMOS übereinander und überdecken sich in der Draufsicht zu einem großen Teil. Den seitlichen Abstand, den man früher zwischen ihnen lassen musste, braucht man bei der Höhe der Standardzelle also nicht mehr mitzurechnen.

Auf dem [CFET-Zweig der Grafik](https://drupal.imec-int.com/sites/default/files/2026-08/Figure%201%20-%20imec%20roadmap.jpg) ist für A7 um 2033 eine Zellhöhe von etwa 80 nm oder 4,5 Spuren vorgesehen. Bei A3 um 2038 sinkt der Zielwert auf etwa 50 nm oder drei Spuren. Das sind Entwicklungsziele. Die folgenden Ströme und Widerstände stammen aus Versuchsbauelementen.

<div id="rückseitige-kontakte-für-den-unteren-transistor" aria-hidden="true"></div>

### 8.3 Source-Drain-Epitaxie und Rückseitenkontakt des unteren CFET-Transistors

Am einfachsten schließt man zwei übereinanderliegende Transistoren an, indem man von der Vorderseite aus Kontaktlöcher öffnet. Um den unteren Transistor zu erreichen, muss das Loch seitlich am oberen Bauelement vorbei bis ganz nach unten reichen. Je tiefer es ist, desto schwieriger lässt sich der Widerstand des Metallkontakts kontrollieren. Zudem muss man dafür zwischen den Source- und Drainbereichen des oberen Transistors und der Verdrahtung auf der Vorderseite Platz lassen. Hier zeigt sich ein Vorteil eines rückseitigen Stromversorgungsnetzes (BSPDN) für CFETs. Dreht man den Wafer um, erreicht man Source oder Drain des unteren Transistors von der Rückseite aus auf kurzem Weg.

Wie groß dieser rückseitige Kontakt werden kann, hängt allerdings von einem Epitaxieschritt ab, der noch vor dem Umdrehen des Wafers stattfindet.

Nehmen wir einen monolithisch integrierten CFET mit einem pMOS-Transistor unten. Für Source und Drain lässt man bordotiertes Siliziumgermanium (SiGe:B) epitaktisch wachsen. Will man die rückseitige dielektrische Isolierschicht (BDI) erst nach dem Umdrehen des Wafers herstellen, liegt beim Wachstum des Siliziumgermaniums das Siliziumsubstrat darunter noch frei. Sowohl die Kanalenden als auch das Substrat bestehen aus einkristallinem Silizium. An beiden Stellen kann das Kristallwachstum einsetzen. Das Siliziumgermanium wächst dann zugleich von den Kanalenden her und vom Substrat aus nach oben.

Die vom Substrat aus gewachsenen Bereiche fallen unterschiedlich groß aus und nehmen genau den Platz ein, an dem später das Kontaktmetall sitzen soll. Wartet man mit der Isolierung, bis der Wafer umgedreht ist, ist es schon zu spät.

Auf dem VLSI-Symposium 2026 und in einem technischen Bericht vom September desselben Jahres stellte imec ein Verfahren vor, bei dem die rückseitige dielektrische Isolierschicht vorab von der Vorderseite aus gebildet wird (Frontside-formed BDI). Gleich zu Beginn, wenn man abwechselnd Silizium und Siliziumgermanium zu einem Si/SiGe-Übergitter aufwachsen lässt, fügt man eine zusätzliche SiGe-Schicht mit höherem Germaniumgehalt ein. Diese Schicht hält den Platz nur vorübergehend besetzt und wird später wieder entfernt. Deshalb nennt man sie Opferschicht.

Im bisherigen Prozess gibt es schon einen Schritt, bei dem zwischen dem oberen und dem unteren Gate eine mittlere dielektrische Isolierschicht (MDI) entsteht. Im selben Schritt kann man die germaniumreiche SiGe-Schicht selektiv entfernen und den frei gewordenen Raum mit einem isolierenden Dielektrikum füllen. So lassen sich die vorhandenen Anlagen weiterverwenden. Wenn man anschließend Source und Drain des unteren Transistors epitaktisch wachsen lässt, ist das Silizium darunter bereits abgedeckt. Das Siliziumgermanium wächst nur noch von den Kanalenden aus, genau dort, wo man es braucht.

Auf der Rückseite folgt noch ein weiterer Isolationsschritt. Imec optimierte auch das Bonden, das Dünnen und die rückseitige Kontaktätzung. Gegenüber dem herkömmlichen Verfahren sank der Zugangswiderstand des unteren pFET von 1.753 auf 378 Ω·μm. Der Treiberstrom erreichte etwa das Fünffache. Gegenüber früheren Berichten stieg der Anteil funktionsfähiger unterer pFETs von 45 % auf 85 %. In diese Werte gehen die Verbesserungen des gesamten Ablaufs ein.

<figure><a href="/images/semiconductor-thin-films/cfet-bdi.svg" style="display:block"><img src="/images/semiconductor-thin-films/cfet-bdi.svg" width="760" height="324" alt="Keimbildung von SiGe:B am unteren pFET" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 16</strong>　In A wächst SiGe:B auch vom freiliegenden Substrat aus. In B verhindert die vorab von der Vorderseite aus gebildete Isolierschicht dieses Wachstum. Der Bericht bezeichnet den von 1.753 auf 378 Ω·μm gesunkenen Wert als Zugangswiderstand (access resistance). <a href="https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell" hreflang="en">imec · VLSI 2026</a></figcaption></figure>

<div id="die-schwellenspannung-in-einem-spalt-von-gut-zehn-nanometern-einstellen" aria-hidden="true"></div>

### 8.4 Schichtfolge im Gate und Schwellenspannung

Auf ein und demselben Chip sollen manche Schaltungen möglichst schnell schalten, bei anderen kommt es mehr darauf an, wie viel Leckstrom im ausgeschalteten Zustand fließt. Für den Entwurf braucht man daher Transistoren mit unterschiedlichen Schwellenspannungen (Vₜ). Früher variierte man dazu häufig die Art und Dicke der Metallschicht, die die Austrittsarbeit des Gates bestimmt. So ließ sich einstellen, bei welcher Gatespannung der Transistor zu leiten beginnt.

Zwischen zwei benachbarten freitragenden Silizium-Nanosheets ist der Spalt heute nur noch gut zehn Nanometer breit. Zuerst muss man beide einander zugewandten Flächen mit dem Gatedielektrikum überziehen. Bringt man dann noch mehrere unterschiedlich dicke Metallschichten ein, bleibt für die anschließende Füllung nur sehr wenig Platz.

Eine andere Möglichkeit ist, per ALD eine hauchdünne Schicht etwa aus Lanthanoxid abzuscheiden, sodass Lanthan (La) nahe der Grenzfläche zwischen SiO₂ und Hafniumdioxid (HfO₂) elektrische Dipole bildet. Schon eine geringfügige Verschiebung der positiven und negativen Ladungen gegeneinander verändert die elektrischen Potenziale beiderseits der Grenzfläche. Darüber lässt sich die Schwellenspannung einstellen. Will man so Bauelemente mit unterschiedlichen Schwellenspannungen (Multi-Vₜ) herstellen, muss man noch entscheiden, in welchem Schritt beim Aufbau des Gatedielektrikums man das lanthanhaltige Material einbringt.

Wartet man damit bis zum Schluss (Dipole-last), lässt man erst die HfO₂-Schicht vollständig aufwachsen und scheidet darauf das lanthanhaltige Material ab. Bei hoher Temperatur diffundiert das Lanthan dann bis in die Nähe der Grenzfläche. Für den bereits fertigen unteren Transistor kann diese zusätzliche Erwärmung das thermische Budget überschreiten. Bringt man das Material gleich zu Beginn ein (Dipole-first), kann man bei der anschließenden Strukturierung und Ätzung der einzelnen Bereiche leicht die sehr dünne Grenzschicht beschädigen.

Auf dem VLSI-Symposium 2026 stellte imec das Dipole-Middle-Verfahren vor. Auf eine erste dünne HfO₂-Schicht folgen Lanthanoxid und ein schonender Temperschritt. Danach entfernt man nicht umgesetztes Material, ergänzt das HfO₂ und tempert erneut. Die erste Schicht schützt die Grenzfläche bei der Strukturierung und hält den Diffusionsweg kurz.

<figure><a href="/images/semiconductor-thin-films/dipole.svg" style="display:block"><img src="/images/semiconductor-thin-films/dipole.svg" width="760" height="304" alt="Dicke des Dielektrikums beim Auftrag von Lanthanoxid in drei Dipolprozessen" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 17</strong>　Alle drei Bilder zeigen den Zustand unmittelbar nach Abscheidung des Lanthanoxids in Gold, vor dem Tempern. In A liegt es direkt auf SiO₂, in B auf dünnem HfO₂ und in C auf der vollständigen HfO₂-Schicht. <a href="https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell" hreflang="en">imec · Fig. 5</a></figcaption></figure>

<div id="rutheniumleitungen-mit-16-nm-mittenabstand" aria-hidden="true"></div>

### 8.5 Semi-Damascene-Prozess für Rutheniumleitungen mit 16 nm Raster

Bei der Kupferverdrahtung war vorhin von einer sehr dünnen Barriereschicht die Rede. Kupfer diffundiert leicht in das umgebende Dielektrikum. Bevor man den Graben mit Kupfer füllt, muss man deshalb den Boden und beide Seitenwände mit dieser Schicht auskleiden. Zeichnet man den Graben auf ein Blatt Papier und zieht auf beiden Seiten je einen Rand nach, sieht man schon, wo das Problem bei abnehmender Leiterbahnbreite liegt. Die Breite des Grabens lässt sich halbieren, die Dicke der beiden Ränder aber kaum.

Rückt man in den wenigen lokalen Verdrahtungsebenen unmittelbar über den Transistoren die Metallleiterbahnen auf 18 nm, 16 nm oder noch weniger zusammen, nimmt die Barriereschicht bei manchen Strukturen fast die Hälfte des Grabenquerschnitts ein. Die verbleibende Kupferbahn ist dann schon schmaler als die mittlere freie Weglänge der Elektronen. Die Elektronen werden häufiger an der Oberfläche der Kupferbahn und an den Korngrenzen gestreut. Damit steigt auch der spezifische Widerstand des Kupfers selbst.

Will man unter diesen Bedingungen zwei Metalle vergleichen, muss man sich ansehen, wie viel leitender Querschnitt jeweils in einem gleich breiten Graben bleibt und welchen spezifischen Widerstand das Metall als schmale Leiterbahn hat. Eine der Alternativen, die imec untersucht, ist Ruthenium (Ru). Ruthenium diffundiert kaum in das umgebende Dielektrikum, sodass man bei manchen Strukturen auf die Barriereschicht verzichten kann. Bei sehr kleinen Leiterbahnbreiten kann der Widerstand einer Rutheniumbahn unter dem einer Kupferbahn liegen.

Mit Ruthenium lässt sich auch die Reihenfolge der Arbeitsschritte ändern. Ruthenium kann man direkt trockenätzen. Für die Leiterbahnen der oberen Ebene kann man also so vorgehen wie einst bei den Aluminiumbahnen. Die darunterliegenden Durchkontaktierungen muss man weiterhin füllen. Das Verfahren, das beide Schritte kombiniert, nennt man „Semi-damascene“.

Zunächst scheidet man Metall in den Kontaktlöchern ab. Sind sie gefüllt, setzt man die Abscheidung fort, bis die gesamte Oberfläche mit einer ausreichend dicken Rutheniumschicht bedeckt ist. Aus dieser Schicht ätzt man direkt die hohen, schmalen Leiterbahnen heraus. Erst zum Schluss füllt man die Zwischenräume mit einem isolierenden Dielektrikum. Bei manchen Entwürfen lässt man zwischen den Leiterbahnen sogar gezielt Luftspalte (Air-gap) frei, um die parasitäre Kapazität zu verringern.

<figure><a href="/images/semiconductor-thin-films/ru-flow.svg" style="display:block"><img src="/images/semiconductor-thin-films/ru-flow.svg" width="760" height="300" alt="Via-Füllung, Ätzen der Ru-Leitungen und zwei Möglichkeiten zur Isolation" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 18</strong>　1 Das dunkelblaue Ru wächst über die Via-Öffnungen hinaus. 2 Eine goldene Hartmaske schützt die Leitungen beim Ätzen. Den Abschluss bilden durchgehendes Dielektrikum (3A) oder geschlossene Luftspalte (3B). Der untere blaue Streifen ist die darunterliegende Leitung. <a href="https://www.imec-int.com/en/articles/semi-damascene-metallization-inflection-point-back-end-line-processing" hreflang="en">imec · Fig. 1</a></figcaption></figure>

Im Querschnitt sehen diese Luftspalte ein wenig aus wie die Hohlräume, die wir weiter oben beim Abscheiden von Isolierschichten vermeiden wollten. Schließt sich die Öffnung beim Füllen eines Spalts versehentlich zu früh, lässt sich kaum kontrollieren, wo ein Hohlraum bleibt und wie groß er wird. Soll ein Luftspalt zur Isolierung dienen, muss man seine Lage und Größe schon beim Entwurf festlegen.

Die Kosten dieses Verfahrens werden ähnlich hoch eingeschätzt wie die des herkömmlichen Dual-Damascene-Verfahrens mit Kupfer. Außerdem lassen sich damit vollständig selbstjustierende Durchkontaktierungen (FSAV) herstellen. Nach dem Füllen der Zwischenräume nutzt man die unterschiedliche Ätzbarkeit der Materialien aus. Man entfernt selektiv das Siliziumnitrid und überätzt anschließend das Ruthenium in kontrolliertem Maß. So bestimmen die Kanten der Leiterbahnen in der oberen und unteren Metallebene die Lage der Durchkontaktierung mit. Selbst wenn die Muster der beiden Ebenen bei der Lithografie mit extrem ultraviolettem Licht (EUV) leicht gegeneinander versetzt sind, ist die Gefahr geringer, dass die Durchkontaktierung die Nachbarbahn berührt und einen Kurzschluss verursacht.

Auf der International Interconnect Technology Conference (IITC) 2025 stellte imec eine Reihe von Versuchen zur Rutheniumverdrahtung vor. Die Forschenden nutzten eine Strukturumkehr, passten das Verfahren zum Füllen der Zwischenräume mit SiO₂ an und änderten die Reihenfolge der Ätzschritte für das Ruthenium. Damit verringerten sie die Oxidation der Hartmaske aus Siliziumnitrid (SiN) und verhinderten, dass zwischen benachbarten Leiterbahnen Metallbrücken stehen blieben. Die so hergestellten Rutheniumbahnen hatten einen Abstand von 16 nm und einen mittleren Widerstand pro Längeneinheit von 656 Ω/μm. Die 16 nm sind hier von der Mitte einer Bahn bis zur Mitte der nächsten gemessen.

<figure><a href="/images/semiconductor-thin-films/ru-pitch.svg" style="display:block"><img src="/images/semiconductor-thin-films/ru-pitch.svg" width="760" height="296" alt="Mittenabstand benachbarter Rutheniumleitungen" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></a><figcaption style="font-size:.89em;line-height:1.65;color:var(--text);margin-top:.7em"><strong style="color:var(--rubric)">Abb. 19</strong>　Die 16 nm werden von der Mitte einer Leiterbahn bis zur Mitte der nächsten gemessen. Der Abstand umfasst eine Leiterbahnbreite und einen Zwischenraum. <a href="https://www.imec-int.com/en/press/imec-demonstrates-16nm-pitch-ru-lines-record-low-resistance-obtained-using-semi-damascene" hreflang="en">imec · IITC 2025</a></figcaption></figure>

Im März 2026 erhielt imec von ASML die [EXE:5200](https://www.imec-int.com/en/press/imec-receives-worlds-most-advanced-high-na-euv-system), eine EUV-Lithografieanlage mit hoher numerischer Apertur (High-NA EUV). Untersucht man damit Verdrahtungen mit noch kleineren Abständen, muss man nach der Lithografie noch prüfen, ob sich die hohen, schmalen Rutheniumbahnen gleichmäßig ätzen lassen, ob die Abscheidung auch ohne Barriereschicht stabil verläuft und ob die benachbarten Bahnen nach dem Füllen der Zwischenräume zuverlässig voneinander isoliert sind.

<div id="was-passiert-wenn-der-siliziumkanal-noch-dünner-wird" aria-hidden="true"></div>

### 8.6 Materialgrenzen bei zweidimensionalen Kanälen und gestapelten Systemen

Schauen wir auf der Roadmap von imec noch weiter voraus. Für noch weit in der Zukunft liegende Technologieknoten wie [A2](https://www.imec-int.com/en/articles/introducing-2d-material-based-devices-logic-scaling-roadmap) ziehen die Forschenden Bauelemente mit Kanallängen unter 10 nm in Betracht. Hier muss man zwei Maße auseinanderhalten. Die Kanallänge misst man in Richtung von Source nach Drain, die Kanaldicke senkrecht zur Oberfläche des Nanosheets. Damit das Gate einen kürzeren Kanal noch gut steuern kann, muss man die Nanosheets oft auch dünner machen.

Ist der Siliziumkanal erst einmal dünner als 10 nm, können die Beweglichkeit der Ladungsträger und der Strom im eingeschalteten Zustand bei weiterer Verringerung der Dicke deutlich abnehmen. Damit kommen zweidimensionale Halbleiter ins Spiel, die von Haus aus nur wenige Atomlagen dick sind. Eine Materialklasse, die imec untersucht, sind die Übergangsmetalldichalkogenide (MX₂). So lässt sich etwa Molybdändisulfid (MoS₂) für den n-Kanal und Wolframdiselenid (WSe₂) für den p-Kanal verwenden.

Will man aus einer solchen Schicht einen brauchbaren Transistor bauen, ist schon die Dotierung schwierig. Bei Siliziumbauelementen bringt man die Dotierstoffe häufig durch Ionenimplantation bis in eine vorgegebene Tiefe ein. Damit stellt man die Schwellenspannung ein und senkt den Widerstand. Ein zweidimensionales Material ist insgesamt nur wenige Atomlagen dick. Schlagen die Ionen Atome aus dem Gitter, können die zurückbleibenden Defekte den Ladungstransport erheblich behindern. Sowohl die elektrostatische Dotierung als auch die Oberflächendotierung werden untersucht. Wie man die Wirkung der Dotierung in der Serienfertigung zuverlässig steuern kann, ist noch offen.

Auch der Anschluss der Metallelektroden bereitet Schwierigkeiten. Beim Übergang vom Metall in den Halbleiter müssen die Elektronen am Kontakt unter Umständen eine Schottky-Barriere überwinden. Bei Silizium lässt sich der Kontaktwiderstand durch eine starke Dotierung des Kontaktbereichs in Verbindung mit Metallsiliziden verringern. Auf ein nur wenige Atomlagen dickes Material lässt sich dieses Vorgehen kaum übertragen. Die Kontaktwiderstände an Source und Drain fallen daher oft recht hoch aus.

Silizium hat noch einen praktischen Vorteil. Aus ein und demselben Material lassen sich sowohl nMOS- als auch pMOS-Transistoren herstellen. Bei den zweidimensionalen Materialien, die heute zur Wahl stehen, eignet sich ein guter Elektronenleiter nicht unbedingt auch für den Transport von Löchern. Entscheidet man sich für die beiden oben genannten Verbindungen von Molybdän und Wolfram, muss man beide Halbleiter im selben CFET-Stapel getrennt voneinander aufwachsen lassen. Beim Wachstum des zweiten Materials muss das erste sowohl die Temperatur als auch die eingesetzten Ausgangsstoffe vertragen.

Eine Überlegung ist, zweidimensionale Materialien zunächst in planaren Bauelementen einzusetzen, bei denen die Anforderungen an die Leistungsfähigkeit etwas geringer sind. So ließen sich Erfahrungen mit der Schichtherstellung und der Kontaktierung sammeln. Zudem könnten die Produkte, die früher in Serie gehen, einen Teil der Forschungs- und Entwicklungskosten mittragen.

Beim Konzept [CMOS 2.0](https://www.imec-int.com/en/articles/cmos-20-revolution), das imec in der Roadmap von 2026 beschreibt, betrachtet man für die Wahl der Fertigungsprozesse das gesamte System auf einem Chip (SoC). Die einzelnen Funktionsblöcke auf dem Chip stellen unterschiedliche Anforderungen an die Geschwindigkeit der Bauelemente, die Verdrahtungsdichte und die Kosten. Man kann die Funktionen auf mehrere Ebenen verteilen und für jede die passende Bauelementstruktur und das passende Verfahren zur Schichtherstellung wählen. Nach der Fertigung verknüpft man die Ebenen durch dicht gepackte dreidimensionale Verbindungen. So braucht man die teuersten Fertigungsprozesse der neuesten Generation nur für die Teile, die von einer Verkleinerung der Strukturen tatsächlich profitieren.

### 8.7 Prozesstemperatur, Strukturtiefe und Durchsatz

Für die untersten Spalt eines gestapelten Bauelements würde ich den lokalen Zuwachs pro Zyklus gegen die Dosierzeit auftragen, mit je einer Kurve für die Ebene, den Eingang und das hintere Ende. Wo die Kurven abflachen, zeigt, wie viel Zeit der Zyklus für diese Dosis lassen muss. Leckstrom und Schwellenspannung des unteren Transistors vor und nach dem Prozess zeigen, ob er die thermische Belastung verträgt.

Sättigt die tiefste Stelle zu langsam, würde ich Düsen und Strömungsweg ändern und die Zahl guter Wafer pro Stunde vergleichen. Bei selektiver Abscheidung zählt zusätzlich, ab welchem Zyklus auf der Nachbarfläche erste Keime entstehen. Tauchen sie vor Erreichen der Zieldicke auf, ist das Zeitfenster für selektives Wachstum bereits geschlossen.

Bei der thermischen Oxidation liegt die Siliziumoberfläche im Ofen frei, gerade damit das Oxidationsmittel mit ihr reagieren kann. Beim CFET muss man schon für die Frage, welches kleine Stück Silizium freiliegen soll, mehrere Prozessschritte vorausdenken. Wenn Source und Drain des unteren Transistors wachsen, muss das Silizium an den Kanalenden freiliegen. Das unmittelbar angrenzende Siliziumsubstrat muss man zuvor mit einer Isolierschicht abdecken. Wie viel Platz nach dem Umdrehen des Wafers für den rückseitigen Metallkontakt bleibt, steht schon fest, wenn auf der Vorderseite das Siliziumgermanium wächst.

<p style="font-size:.87em;color:var(--text);border-top:1px solid var(--rule);padding-top:1em">Die Abbildungen 6, 8, 11, 12 und 13 orientieren sich an den Skizzen im Beitrag von iFrog Technology zur Halbleiterbeschichtung vom 11. Oktober 2024. Die Vorlagen für die Abbildungen 6, 8 und 12 stehen auf den Seiten 20, 10 und 9.</p>
