---
title: "SystemVerilog Syntax Notes"
description: "A quick reference for writing RTL, with examples of declarations, combinational and sequential logic, operators, slices, sign extension and immediate assertions."
date: 2026-12-16
category: SystemVerilog
tags: [RTL]
draft: false
---

I keep looking up the same details when I write RTL. Which index selects a word in an array? What does `&a` do on its own? Does a slice keep the sign of the original vector? Here are my notes, with short examples I can run together.

## 1. Declarations, widths and arrays

```system-verilog
logic [7:0] a, b;
logic signed [7:0] s;
logic [7:0] mem [0:3];
```

- `logic [7:0] a` declares an 8-bit vector, unsigned by default. A signed 8-bit vector like `s` can represent integers from −128 to 127.
- `mem` holds four 8-bit words. `mem[2]` selects the word at index 2, and `mem[2][7]` selects its most significant bit.
- In `8'h80`, the `8` gives the width and the `h` specifies hexadecimal. `8'h80` and `8'sh80` have identical bits. The first represents 128 and the second represents −128.

## 2. Combinational and sequential logic

**Continuous assignment** uses `assign`. This two-input multiplexer selects `a` when `sel` is 1 and `b` when it is 0.

```system-verilog
wire [7:0] y;
assign y = sel ? a : b;
```

**Combinational logic** can also go in an `always_comb` block. With blocking assignments (`=`), I can set a default first and override it when a condition holds. Giving `next` a value on every path avoids inferring a latch.

```system-verilog
always_comb begin
  next = b;
  if (sel) next = a;
end
```

**Sequential logic** typically uses `always_ff` with nonblocking assignments (`<=`). Here are two registers in series.

```system-verilog
always_ff @(posedge clk) begin
  q1 <= next;
  q2 <= q1;
end
```

Suppose `next = 8'hc0` and `q1 = 8'h30` just before the rising edge. After the updates, `q1` holds `8'hc0` and `q2` holds the old value of `q1`, which was `8'h30`. This is the example I use to remember how [nonblocking assignments](https://systemverilog.dev/3.html) work.

## 3. Bitwise, logical and reduction operators

```system-verilog
a = 8'b1100_0000;
b = 8'b0011_0000;

mask  = a & b;    // 8'b0000_0000
both  = a && b;   // 1'b1
all_a = &a;       // 1'b0
any_a = |a;       // 1'b1
```

- `a & b` applies AND to each pair of bits. Two 8-bit operands give an 8-bit result.
- `a && b` tests whether both operands are true. Here both are nonzero, so the result is 1 even though the two inputs have no set bits in common.
- `&a` checks whether every bit is 1. `|a` checks whether at least one bit is 1. Both [reduction operators](https://systemverilog.dev/2.html) return one bit.

## 4. Bit-selects and part-selects

`word[7]` selects a single bit. `word[15:8]` selects eight consecutive bits. To pick a byte by index, use `+:` or `-:`.

```system-verilog
word = 32'h0080_7f01;
idx  = 2;
lane = word[8*idx +: 8];  // word[23:16] = 8'h80
top  = word[23 -: 8];     // word[23:16] = 8'h80
```

Here `word` is declared as `logic [31:0]`. The first selection starts at bit 16 and counts up eight positions. The second starts at bit 23 and counts down eight positions. Both give `word[23:16]`, in the same bit order.

I read the syntax as **start on the left, width on the right**. The start can vary. The width must be constant.

## 5. Concatenation, replication and sign extension

Using `lane = 8'h80` from the previous example, here are two ways to widen the byte to 32 bits.

```system-verilog
zero_ext = {24'b0, lane};          // 32'h0000_0080
sign_ext = {{24{lane[7]}}, lane};  // 32'hffff_ff80
```

- `{a, b}` puts `a` in the high bits and `b` in the low bits.
- `{24{lane[7]}}` makes 24 copies of the top bit. Here `lane[7]` is 1, so the upper 24 bits are all ones.
- `{{24{lane[7]}}, lane}` joins those copies to the original byte. The result is the 32-bit two's complement representation of −128.

A concatenation produces an unsigned expression. For subsequent signed arithmetic, I can use `$signed(sign_ext)`.

## 6. Right shifts and signedness

```system-verilog
s = 8'sh80;                   // -128
x1 = s >> 1;                  // 8'h40
x2 = s >>> 1;                 // 8'hc0
x3 = s[7:0] >>> 1;            // 8'h40
x4 = $signed(s[7:0]) >>> 1;   // 8'hc0
```

`>>` shifts in zeros. With `>>>`, a signed shift expression copies the sign bit and an unsigned one shifts in zeros.

The detail I tend to forget is `s[7:0]`. A part-select is unsigned even when it selects every bit. `$signed` gives those eight bits a signed interpretation without changing their width or bit pattern. See the language rules for [shift operators](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=270) and [expression evaluation](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=287).

## 7. Immediate assertions

An immediate `assert` checks a condition when execution reaches that line. An `else` clause specifies what to do if the check fails.

```system-verilog
assert (sign_ext == 32'hffff_ff80)
  else $fatal(1, "Sign extension failed");
```

Here is an example adapted from my [RV32I ALU check](https://github.com/HaibaraAIsuki/rv32i-formallab/commit/d94cdd8c4365be5062b5c279b47bb275ce49dc21). Both `src` and `result` are unsigned 32-bit vectors, and `shamt` is the shift count.

```system-verilog
result = $signed(src) >>> shamt;
assert ($signed(result) == ($signed(src) >>> shamt));
```

I used `$signed` on both sides of `==`. Leaving `result` unsigned would give the comparison an unsigned context that also affects the shift. For `32'h8000_0000` shifted right by one, the ALU produces `32'hc000_0000`, while the expression in the mixed comparison evaluates to `32'h4000_0000`.

Another line in the [formal harness](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/formal/alu_properties.sv) reads `(* anyconst *) logic [31:0] a;`. The `(* ... *)` syntax attaches an attribute. In the [Yosys formal flow](https://yosyshq.readthedocs.io/projects/sby/en/latest/verilog.html), `anyconst` lets the solver choose an arbitrary constant.

## Example files

I put the examples in [syntax_notes.sv](/code/syntax_notes.sv). Download the file and run these commands in a Vivado shell. A successful run prints `PASS syntax_notes`.

```sh
xvlog --sv syntax_notes.sv
xelab work.syntax_notes -s notes_sim
xsim notes_sim -runall
```

The separate [ALU testbench](/code/alu_probe.sv) uses [this version of alu.sv](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/rtl/alu.sv). It covers eight input words and every shift count from 0 through 31.
