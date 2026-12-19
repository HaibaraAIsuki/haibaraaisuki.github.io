---
title: "SystemVerilog 常用语法整理"
description: "写 RTL 时的学习笔记，整理了信号声明、组合逻辑与时序逻辑、常用运算符、位选与切片、拼接、符号扩展和立即断言。"
date: 2026-12-16
category: SystemVerilog
tags: [RTL]
draft: false
---

写 RTL 时，我经常要回头确认几个细节，比如数组的两个下标分别选什么，`&a` 和 `a & b` 有什么区别，还有切片之后符号位怎么处理。把这些写法记在一起，方便以后查。

## 1. 信号声明、位宽和数组

```system-verilog
logic [7:0] a, b;
logic signed [7:0] s;
logic [7:0] mem [0:3];
```

- `logic [7:0] a` 声明一个 8 位向量，默认无符号。`logic signed [7:0] s` 的取值范围是 −128 到 127。
- `mem` 有 4 个元素，每个元素 8 位。`mem[2]` 取下标为 2 的元素，`mem[2][7]` 再取这个元素的最高位。
- 常量 `8'h80` 中，`8` 是位宽，`h` 表示十六进制。`8'h80` 和 `8'sh80` 的比特相同，前者表示 128，后者表示 −128。

## 2. 组合逻辑与时序逻辑

**连续赋值**用 `assign`。下面是一个二选一多路选择器，`sel` 为 1 时选 `a`，为 0 时选 `b`。

```system-verilog
wire [7:0] y;
assign y = sel ? a : b;
```

**组合逻辑**也可以写在 `always_comb` 里。这里用阻塞赋值 `=`，先给 `next` 一个默认值，再按条件覆盖。这样 `sel` 为 0 时也有明确的赋值，避免推断出锁存器。

```system-verilog
always_comb begin
  next = b;
  if (sel) next = a;
end
```

**时序逻辑**常用 `always_ff` 和非阻塞赋值 `<=`。下面是两级寄存器。

```system-verilog
always_ff @(posedge clk) begin
  q1 <= next;
  q2 <= q1;
end
```

假设上升沿到来之前，`next = 8'hc0`，`q1 = 8'h30`。这次更新后，`q1` 变成 `8'hc0`，`q2` 拿到的是 `q1` 更新前的值 `8'h30`。这也是我区分[阻塞赋值和非阻塞赋值](https://systemverilog.dev/3.html)时最常用的例子。

## 3. 按位、逻辑和归约运算

```system-verilog
a = 8'b1100_0000;
b = 8'b0011_0000;

mask  = a & b;    // 8'b0000_0000
both  = a && b;   // 1'b1
all_a = &a;       // 1'b0
any_a = |a;       // 1'b1
```

- `a & b` 对应位分别做与运算，两个 8 位输入得到一个 8 位结果。
- `a && b` 判断两个输入是否都为真。这里两个数都非零，所以结果为 1，即使它们没有任何一位同时为 1。
- `&a` 把 `a` 的所有位做与运算，检查是否全为 1。`|a` 检查是否至少有一位为 1。这两种[归约运算](https://systemverilog.dev/2.html)都只返回一位。

## 4. 位选与切片

`word[7]` 取一位，`word[15:8]` 取连续的 8 位。要根据下标选择一个字节，可以用 `+:` 或 `-:`。

```system-verilog
word = 32'h0080_7f01;
idx  = 2;
lane = word[8*idx +: 8];  // word[23:16] = 8'h80
top  = word[23 -: 8];     // word[23:16] = 8'h80
```

这里 `word` 声明为 `logic [31:0]`。`8*idx +: 8` 从第 16 位往编号大的方向取 8 位，`23 -: 8` 从第 23 位往编号小的方向取 8 位。两种写法取到的都是 `word[23:16]`，位序相同。

记法是**左边写起点，右边写宽度**。起点可以是变量，宽度必须是常量。

## 5. 拼接、重复和符号扩展

沿用上面的 `lane = 8'h80`，把它扩展到 32 位。

```system-verilog
zero_ext = {24'b0, lane};          // 32'h0000_0080
sign_ext = {{24{lane[7]}}, lane};  // 32'hffff_ff80
```

- `{a, b}` 把 `a` 放在高位，`b` 放在低位。
- `{24{lane[7]}}` 把最高位复制 24 份。这里 `lane[7]` 为 1，所以高 24 位全部补 1。
- `{{24{lane[7]}}, lane}` 先重复，再拼接。这样就把 8 位的 −128 扩展成了对应的 32 位补码。

注意，拼接结果本身是无符号的。后续要做有符号运算，可以显式写 `$signed(sign_ext)`。

## 6. 右移和符号转换

```system-verilog
s = 8'sh80;                   // -128
x1 = s >> 1;                  // 8'h40
x2 = s >>> 1;                 // 8'hc0
x3 = s[7:0] >>> 1;            // 8'h40
x4 = $signed(s[7:0]) >>> 1;   // 8'hc0
```

`>>` 在高位补 0。`>>>` 在移位表达式为有符号类型时复制符号位，为无符号类型时补 0。

容易忘的是 `s[7:0]`。即使取了全部 8 位，切片结果仍然是无符号的。`$signed` 保持位宽和比特不变，让这 8 位重新按有符号数解释。具体规则见标准里的[移位运算](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=270)和[表达式求值](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=287)。

## 7. 立即断言

`assert` 在程序执行到这一行时检查条件。仿真时可以用 `else` 指定检查失败后的处理方式。

```system-verilog
assert (sign_ext == 32'hffff_ff80)
  else $fatal(1, "Sign extension failed");
```

我在 [RV32I 的 ALU 验证](https://github.com/HaibaraAIsuki/rv32i-formallab/commit/d94cdd8c4365be5062b5c279b47bb275ce49dc21)里用过下面的写法。`src` 和 `result` 都是 32 位无符号向量，`shamt` 是移位量。

```system-verilog
result = $signed(src) >>> shamt;
assert ($signed(result) == ($signed(src) >>> shamt));
```

这里两边都写了 `$signed`。如果比较左边直接写 `result`，无符号的比较环境会影响右边的移位。比如 `32'h8000_0000` 算术右移一位应得到 `32'hc000_0000`，比较式右边却可能算出 `32'h4000_0000`。

读[形式验证代码](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/formal/alu_properties.sv)时还会见到 `(* anyconst *) logic [31:0] a;`。其中 `(* ... *)` 是属性语法，`anyconst` 在 [Yosys 的形式验证流程](https://yosyshq.readthedocs.io/projects/sby/en/latest/verilog.html)里表示由求解器任取一个常量。

## 配套代码

上面的例子放在 [syntax_notes.sv](/code/syntax_notes.sv) 里。下载后在 Vivado 命令行环境中运行，检查通过时会打印 `PASS syntax_notes`。

```sh
xvlog --sv syntax_notes.sv
xelab work.syntax_notes -s notes_sim
xsim notes_sim -runall
```

另附 [ALU 测试文件](/code/alu_probe.sv)和[对应版本的 alu.sv](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/rtl/alu.sv)。测试选了 8 个输入值，每个都试了 0 到 31 的全部移位量。
