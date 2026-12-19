---
title: "Notizen zur SystemVerilog-Syntax"
description: "Ein Spickzettel für den RTL-Entwurf mit Beispielen zu Deklarationen, kombinatorischer und sequenzieller Logik, Operatoren, Bitbereichen, Vorzeichenerweiterung und sofortigen Assertions."
date: 2026-12-16
category: SystemVerilog
tags: [RTL]
draft: false
---

Wenn ich RTL schreibe, schlage ich immer wieder dieselben Dinge nach. Mit welchem Index wähle ich ein Wort in einem Array aus? Was bewirkt `&a` für sich allein? Behält ein ausgewählter Bitbereich das Vorzeichen des ursprünglichen Vektors? Hier sind meine Notizen mit kurzen Beispielen, die ich zusammen ausführen kann.

## 1. Deklarationen, Bitbreiten und Arrays

```system-verilog
logic [7:0] a, b;
logic signed [7:0] s;
logic [7:0] mem [0:3];
```

- `logic [7:0] a` deklariert einen 8-Bit-Vektor, standardmäßig ohne Vorzeichen. Ein vorzeichenbehafteter 8-Bit-Vektor wie `s` kann ganze Zahlen von −128 bis 127 darstellen.
- `mem` enthält vier 8-Bit-Wörter. `mem[2]` wählt das Wort an Index 2 aus, `mem[2][7]` dessen höchstwertiges Bit.
- In `8'h80` gibt die `8` die Bitbreite an und das `h` steht für die hexadezimale Schreibweise. `8'h80` und `8'sh80` haben dasselbe Bitmuster. Das erste Literal steht für 128, das zweite für −128.

## 2. Kombinatorische und sequenzielle Logik

Für eine **kontinuierliche Zuweisung** verwende ich `assign`. Dieser Multiplexer hat zwei Eingänge. Er wählt `a`, wenn `sel` den Wert 1 hat, und `b`, wenn der Wert 0 ist.

```system-verilog
wire [7:0] y;
assign y = sel ? a : b;
```

**Kombinatorische Logik** lässt sich auch in einem `always_comb`-Block beschreiben. Mit blockierenden Zuweisungen (`=`) kann ich zuerst einen Standardwert setzen und ihn überschreiben, wenn eine Bedingung erfüllt ist. Weise ich `next` auf jedem Ausführungspfad einen Wert zu, erzeugt die Synthese kein Latch.

```system-verilog
always_comb begin
  next = b;
  if (sel) next = a;
end
```

Für **sequenzielle Logik** verwendet man üblicherweise `always_ff` mit nichtblockierenden Zuweisungen (`<=`). Hier sind zwei Register hintereinandergeschaltet.

```system-verilog
always_ff @(posedge clk) begin
  q1 <= next;
  q2 <= q1;
end
```

Angenommen, unmittelbar vor der steigenden Taktflanke gilt `next = 8'hc0` und `q1 = 8'h30`. Nach der Aktualisierung enthält `q1` den Wert `8'hc0` und `q2` den alten Wert von `q1`, also `8'h30`. An diesem Beispiel merke ich mir, wie [nichtblockierende Zuweisungen](https://systemverilog.dev/3.html) funktionieren.

## 3. Bitweise Operatoren, logische Operatoren und Reduktionsoperatoren

```system-verilog
a = 8'b1100_0000;
b = 8'b0011_0000;

mask  = a & b;    // 8'b0000_0000
both  = a && b;   // 1'b1
all_a = &a;       // 1'b0
any_a = |a;       // 1'b1
```

- `a & b` verknüpft die Bits an jeder Position mit UND. Bei zwei 8-Bit-Operanden ist das Ergebnis ebenfalls 8 Bit breit.
- `a && b` prüft, ob beide Operanden logisch wahr sind. Hier sind beide ungleich null. Das Ergebnis ist also 1, obwohl es keine Bitposition gibt, an der beide Eingänge eine Eins haben.
- `&a` prüft, ob jedes Bit 1 ist. `|a` prüft, ob mindestens ein Bit 1 ist. Beide [Reduktionsoperatoren](https://systemverilog.dev/2.html) liefern jeweils ein Bit.

## 4. Einzelne Bits und Bitbereiche auswählen

`word[7]` wählt ein einzelnes Bit aus, `word[15:8]` acht aufeinanderfolgende Bits. Mit `+:` oder `-:` lässt sich ein Byte über seinen Index auswählen.

```system-verilog
word = 32'h0080_7f01;
idx  = 2;
lane = word[8*idx +: 8];  // word[23:16] = 8'h80
top  = word[23 -: 8];     // word[23:16] = 8'h80
```

Hier ist `word` als `logic [31:0]` deklariert. Die erste Auswahl umfasst acht Bits ab Bit 16 in aufsteigender Richtung. Die zweite umfasst acht Bits ab Bit 23 in absteigender Richtung. Beide ergeben `word[23:16]` mit derselben Bitreihenfolge.

Meine Eselsbrücke für die Schreibweise lautet **links der Startindex, rechts die Breite**. Der Startindex darf variabel sein. Die Breite muss konstant sein.

## 5. Verkettung, Wiederholung und Vorzeichenerweiterung

Mit `lane = 8'h80` aus dem vorigen Beispiel kann ich das Byte auf zwei Arten auf 32 Bit erweitern.

```system-verilog
zero_ext = {24'b0, lane};          // 32'h0000_0080
sign_ext = {{24{lane[7]}}, lane};  // 32'hffff_ff80
```

- `{a, b}` legt `a` in die höherwertigen und `b` in die niederwertigen Bits.
- `{24{lane[7]}}` erzeugt 24 Kopien des höchstwertigen Bits. Hier ist `lane[7]` gleich 1, also sind die oberen 24 Bits alle gesetzt.
- `{{24{lane[7]}}, lane}` stellt diese Kopien dem ursprünglichen Byte voran. Das Ergebnis ist die 32-Bit-Zweierkomplementdarstellung von −128.

Eine Verkettung ergibt einen vorzeichenlosen Ausdruck. Wenn ich anschließend mit Vorzeichen rechnen möchte, kann ich `$signed(sign_ext)` verwenden.

## 6. Rechtsverschiebungen und Vorzeichen

```system-verilog
s = 8'sh80;                   // -128
x1 = s >> 1;                  // 8'h40
x2 = s >>> 1;                 // 8'hc0
x3 = s[7:0] >>> 1;            // 8'h40
x4 = $signed(s[7:0]) >>> 1;   // 8'hc0
```

`>>` schiebt von links Nullen nach. Bei `>>>` hängt es vom Typ des Schiebeausdrucks ab. Ist der Ausdruck vorzeichenbehaftet, wird das Vorzeichenbit kopiert. Ist er vorzeichenlos, werden Nullen nachgeschoben.

Was ich leicht vergesse, ist die Besonderheit von `s[7:0]`. Ein ausgewählter Bitbereich ist immer vorzeichenlos, selbst wenn er alle Bits umfasst. Mit `$signed` werden diese acht Bits als Zahl mit Vorzeichen interpretiert. Bitbreite und Bitmuster bleiben unverändert. Die genauen Regeln stehen im Sprachstandard unter [Schiebeoperatoren](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=270) und [Auswertung von Ausdrücken](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=287).

## 7. Sofortige Assertions

Ein sofortiges `assert` prüft eine Bedingung, sobald die Ausführung diese Zeile erreicht. Der `else`-Zweig legt fest, was bei einer fehlgeschlagenen Prüfung geschieht.

```system-verilog
assert (sign_ext == 32'hffff_ff80)
  else $fatal(1, "Sign extension failed");
```

Dieses Beispiel habe ich aus meiner [Prüfung der RV32I-ALU](https://github.com/HaibaraAIsuki/rv32i-formallab/commit/d94cdd8c4365be5062b5c279b47bb275ce49dc21) abgeleitet. `src` und `result` sind vorzeichenlose 32-Bit-Vektoren. `shamt` gibt an, um wie viele Stellen geschoben wird.

```system-verilog
result = $signed(src) >>> shamt;
assert ($signed(result) == ($signed(src) >>> shamt));
```

Ich habe `$signed` auf beiden Seiten von `==` verwendet. Bliebe `result` vorzeichenlos, würde der gesamte Vergleich in einem vorzeichenlosen Kontext ausgewertet. Das wirkt sich auch auf die Verschiebung aus. Verschiebt man `32'h8000_0000` um eine Stelle nach rechts, liefert die ALU `32'hc000_0000`. Im Vergleich mit gemischten Typen ergibt der Schiebeausdruck dagegen `32'h4000_0000`.

Eine weitere Zeile in der [Umgebung für die formale Verifikation](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/formal/alu_properties.sv) lautet `(* anyconst *) logic [31:0] a;`. Mit der Syntax `(* ... *)` fügt man ein Attribut hinzu. Bei der [formalen Verifikation mit Yosys](https://yosyshq.readthedocs.io/projects/sby/en/latest/verilog.html) erlaubt `anyconst` dem Solver, eine beliebige Konstante zu wählen.

## Beispieldateien

Ich habe die Beispiele in [syntax_notes.sv](/code/syntax_notes.sv) zusammengefasst. Lade die Datei herunter und führe die folgenden Befehle in einer Vivado-Shell aus. Bei einem erfolgreichen Durchlauf erscheint die Ausgabe `PASS syntax_notes`.

```sh
xvlog --sv syntax_notes.sv
xelab work.syntax_notes -s notes_sim
xsim notes_sim -runall
```

Die separate [ALU-Testbench](/code/alu_probe.sv) verwendet [diese Version von alu.sv](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/rtl/alu.sv). Sie prüft acht Eingangswörter mit allen Schiebeweiten von 0 bis 31.
