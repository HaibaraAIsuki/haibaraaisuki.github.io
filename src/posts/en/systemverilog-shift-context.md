---
title: "Why My SystemVerilog Assertion Shifted In a Zero"
description: "My RV32I ALU returned 0xc0000000. A check using the same shift expected 0x40000000. A Verilog lesson in signedness, slices and comparison context."
date: 2026-12-16
category: SystemVerilog
draft: false
---

Shift `0x8000_0000` right by one, keeping the sign bit. My RV32I ALU produced `0xc000_0000`. The assertion expected `0x4000_0000`.

Here are the two lines side by side. Try to spot where the top bit went.

```system-verilog
// ALU, SRA branch
result = $signed(a) >>> b[4:0];

// Original check
assert (result == ($signed(a) >>> b[4:0]));
```

Both lines spell the shift exactly the same way. The clue is on the left. In the [ALU](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/rtl/alu.sv), `result` is the destination of an assignment. In the [original assertion](https://github.com/HaibaraAIsuki/rv32i-formallab/commit/d94cdd8c4365be5062b5c279b47bb275ce49dc21), it is an **unsigned operand** of `==`. That gives it a say in how the shift on the other side is evaluated.

## What hardware does this describe?

A useful first question when reading Verilog is *when does the output change?* Take these two ways to describe the same flip-flop, each in its own module.

```system-verilog
always @(posedge clk) q <= d;       // Verilog
always_ff @(posedge clk) q <= d;    // SystemVerilog
```

On a rising clock edge, the flip-flop samples `d`. The nonblocking assignment `<=` schedules the update to `q`. In a pair of registers wired in series, the second register would sample the first register's old value on that edge.

My ALU uses `always_comb` and blocking assignments (`=`). Every branch supplies a result for the current inputs. There is no clock edge to wait for and no previous cycle to blame. [SystemVerilog defines these specialized procedures in §9.2.2](https://standards.ieee.org/ieee/1800/7743/). The immediate `assert` in this example is also part of the language. You can run the example below without a [UVM testbench](https://www.accellera.org/downloads/standards/uvm).

These are the declarations in the [formal check](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/formal/alu_properties.sv).

```system-verilog
(* anyconst *) logic [31:0] a;
(* anyconst *) logic [31:0] b;
wire [31:0] result;
```

The `(* ... *)` syntax attaches an attribute to a declaration. In this [Yosys formal flow](https://yosyshq.readthedocs.io/projects/sby/en/latest/verilog.html), `anyconst` lets the solver choose an arbitrary constant. For a simulation, I can pick my own values for `a` and `b`. All three vectors are 32 bits wide and unsigned by default.

## How the comparison reaches into the shift

In [RV32I](https://docs.riscv.org/reference/isa/unpriv/rv32.html), register shifts use just the low five bits of the second register. So `b[4:0]` selects a shift count from 0 to 31. Set `b` to 1 and look at the top two bits.

```text
a                1000 ... 0000    8000_0000
SRA by 1         1100 ... 0000    c000_0000
SRL by 1         0100 ... 0000    4000_0000
```

The count is unsigned in both cases. It has no influence on the sign of the value being shifted. What matters is the type of the **shift expression**.

1. In `result = $signed(a) >>> b[4:0]`, `$signed(a)` preserves all 32 bits and treats them as signed. The assignment destination does not impose its unsigned type on the shift. The top bit is copied.
2. In `result == ($signed(a) >>> b[4:0])`, the operands of `==` affect each other's type. Unsigned `result` makes the comparison unsigned. That context propagates into the shift, so `>>>` fills the vacant bit with zero. Parentheses group the operators but leave that context intact.

The two rules worth reading together are [shift operators, §11.4.10](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=270), and [expression evaluation, §11.8](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=287). They explain why printing the shift by itself can hide the bug.

[The fix](https://github.com/HaibaraAIsuki/rv32i-formallab/commit/d94cdd8c4365be5062b5c279b47bb275ce49dc21) changed just the left operand of the assertion.

```system-verilog
assert ($signed(result) == ($signed(a) >>> b[4:0]));
```

Both operands now agree on signed arithmetic. The ALU stayed exactly as it was.

## Keeping every bit can still lose the sign

Suppose `s` holds the same input as a signed vector. Which of these assignments copy its top bit?

```system-verilog
// logic signed [31:0] s = 32'sh8000_0000;
// Each line is a separate assignment to a 32-bit word.
x = s >>> 1;                   // c000_0000
x = s[31:0] >>> 1;             // 4000_0000
x = {s[31], s[30:0]} >>> 1;    // 4000_0000
x = $signed(s[31:0]) >>> 1;    // c000_0000
```

The full-width part-select `s[31:0]` and the concatenation `{s[31], s[30:0]}` both produce unsigned expressions. Even when all 32 bits survive in the same order, the next operation sees a different type. The last line restores the signed interpretation **after** the selection.

The next two branches in the ALU put an unsigned concatenation to good use.

```system-verilog
OP_SLT:  result = {31'b0, ($signed(a) < $signed(b))};
OP_SLTU: result = {31'b0, (a < b)};
```

With `a = 32'hffff_ffff` and `b = 1`, the signed comparison asks whether −1 is less than 1. The unsigned comparison asks whether 4,294,967,295 is less than 1. Each answer takes one bit. The braces put 31 zeros in front of it, giving the destination register either `0x0000_0001` or `0x0000_0000`.

## Reading nested braces from the inside out

A byte load gives the same syntax a second job. Here is a separate example from the testbench. Try to predict `wide` before reading the next line of prose.

```system-verilog
logic [31:0] word, wide;
logic [7:0] lane;
logic [1:0] idx;

word = 32'h0080_7f01;
idx  = 2;
lane = word[8*idx +: 8];
wide = {{24{lane[7]}}, lane};
```

Start at bit `8*idx` and take eight bits toward the higher indices. With `idx = 2`, that selects `word[23:16]`, or `8'h80`. In this [indexed part-select](https://standards.ieee.org/ieee/1800/7743/), the starting position can vary, but the width must be constant.

Now read `{24{lane[7]}}` as “make 24 copies of the sign bit.” The outer braces join those copies to the original byte. That gives `32'hffff_ff80`. The bits are sign-extended, yet the concatenation is still unsigned. For a later signed shift, use `$signed(wide)`.

## Reproduce the failure in one file

Save this as `shift_probe.sv`. It checks for both the original failure and the corrected result, so an unexpected pass of the first comparison also stops the test.

```system-verilog
module shift_probe;
  logic [31:0] a, b, result;
  logic mixed_ok, signed_ok;

  initial begin
    a = 32'h8000_0000;
    b = 32'd1;
    result = $signed(a) >>> b[4:0];

    mixed_ok  = (result == ($signed(a) >>> b[4:0]));
    signed_ok = ($signed(result) == ($signed(a) >>> b[4:0]));

    $display("result=%h mixed=%b signed=%b",
             result, mixed_ok, signed_ok);
    if (result !== 32'hc000_0000 ||
        mixed_ok !== 1'b0 || signed_ok !== 1'b1)
      $fatal(1, "Unexpected shift behavior");
    $finish;
  end
endmodule
```

In a Vivado command shell, run these three commands.

```sh
xvlog --sv shift_probe.sv
xelab work.shift_probe -s shift_probe_sim
xsim shift_probe_sim -runall
```

Vivado Simulator 2018.3 printed `result=c0000000 mixed=0 signed=1`.

## Would the new check catch a broken ALU?

There is still an uncomfortable similarity between the check and the circuit. They both use `>>>`. To check them independently, I started with the input word and repeated `gold = {gold[31], gold[31:1]}` once per shift position. Each step drops the low bit and copies the sign bit by hand.

I tried eight words, four with the top bit set, at every shift count from 0 through 31. The original comparison rejected **124 correct results**. The count makes sense once you see it. Only the four high-bit-set inputs distinguish the two shifts, and a shift of zero changes nothing. That leaves 4 × 31 cases.

The corrected check passed all 256 cases. Then I deliberately selected the logical right shift, SRL, and ran the SRA check against it. All 124 wrong answers were caught. The simulation covers these eight input words. A proof over all 32-bit inputs would require a separate formal run.

To repeat the sweep, save [alu_probe.sv](/code/alu_probe.sv) and the [matching alu.sv](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/rtl/alu.sv) in the same directory.

```sh
xvlog --sv alu.sv alu_probe.sv
xelab work.alu_probe -s alu_probe_sim
xsim alu_probe_sim -runall
```

```text
PASS cases=256 false_alarms=124 wrong=124 detected=124
```

The next time a shift looks right in a waveform and wrong in a check, I'll print the **whole comparison** alongside the isolated shift. That one extra bit of output would have pointed straight at `==`.
