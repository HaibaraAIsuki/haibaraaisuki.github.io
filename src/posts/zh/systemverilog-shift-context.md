---
title: "同一个 SystemVerilog 右移表达式，放进断言怎么就补了 0？"
description: "RV32I 的 ALU 算出了 0xc0000000，断言却期待 0x40000000。从一行 Verilog 写法讲起，拆开看位宽、切片、拼接和符号转换，再用 256 组输入复现。"
date: 2026-12-16
category: SystemVerilog
draft: false
---

把 `0x8000_0000` 算术右移一位，保留符号位。我的 RV32I ALU 算出了 `0xc000_0000`，断言却期待 `0x4000_0000`。

把两行代码摆在一起，看看最高位是在哪儿丢的。

```system-verilog
// ALU, SRA branch
result = $signed(a) >>> b[4:0];

// Original check
assert (result == ($signed(a) >>> b[4:0]));
```

两行里，右移表达式写得一模一样。线索藏在左边。在 [ALU 实现](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/rtl/alu.sv)里，`result` 负责接收赋值。在[原来的断言](https://github.com/HaibaraAIsuki/rv32i-formallab/commit/d94cdd8c4365be5062b5c279b47bb275ce49dc21)里，它成了 `==` 左边的**无符号操作数**，能影响右边的移位怎么算。

## 这几行描述了什么电路？

读 Verilog，我习惯先问一句，输出什么时候会变？比如下面两种写法，分别放在各自的模块里，描述的是同一个 D 触发器。

```system-verilog
always @(posedge clk) q <= d;       // Verilog
always_ff @(posedge clk) q <= d;    // SystemVerilog
```

时钟上升沿到来时，触发器采样 `d`。非阻塞赋值 `<=` 会把 `q` 的更新排到稍后。如果两个这样的寄存器串起来，在同一个上升沿，第二级采到的是第一级更新前的值。

这个 ALU 用的是 `always_comb` 和阻塞赋值 `=`。每条分支都根据当前输入给出结果，不用等下一个时钟沿。排查时，先前那一拍就可以从嫌疑名单里划掉了。[SystemVerilog 标准的第 9.2.2 节](https://standards.ieee.org/ieee/1800/7743/)介绍了这几种过程块。这里的立即断言 `assert` 也是语言自带的，复现实验用不上 [UVM 验证框架](https://www.accellera.org/downloads/standards/uvm)。

再看[形式验证文件](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/formal/alu_properties.sv)里的声明。

```system-verilog
(* anyconst *) logic [31:0] a;
(* anyconst *) logic [31:0] b;
wire [31:0] result;
```

`(* ... *)` 给声明附加了一个属性。在这个 [Yosys 形式验证流程](https://yosyshq.readthedocs.io/projects/sby/en/latest/verilog.html)里，`anyconst` 允许求解器任取一个常量。做仿真时，我们可以自己指定 `a` 和 `b`。这三根总线都是 32 位，默认都按无符号数解释。

## 比较运算怎么影响了右边的移位？

[RV32I 的寄存器移位指令](https://docs.riscv.org/reference/isa/unpriv/rv32.html)只用第二个源寄存器的低五位决定移几位。所以 `b[4:0]` 取出的移位量范围是 0 到 31。让 `b` 等于 1，盯住最高两位看。

```text
a                1000 ... 0000    8000_0000
SRA by 1         1100 ... 0000    c000_0000
SRL by 1         0100 ... 0000    4000_0000
```

两次移位的移位量都是无符号数。它只决定移几位。至于空出来的位置补什么，要看**移位表达式本身的类型**。

1. 单独写 `result = $signed(a) >>> b[4:0]` 时，`$signed(a)` 保留原来的 32 位，把它们当作有符号数。赋值目标 `result` 的无符号类型不会传给右边的移位，所以最高位补 1。
2. 写成 `result == ($signed(a) >>> b[4:0])` 时，`==` 两边的操作数会互相影响。左边的 `result` 让这次比较按无符号数进行。这个类型又传回右边的移位表达式，于是 `>>>` 补了 0。括号只管运算分组，挡不住类型传递。

把标准里的[移位运算符规则（第 11.4.10 节）](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=270)和[表达式求值规则（第 11.8 节）](https://rfsoc.mit.edu/6S965/_static/F25/documentation/1800-2017.pdf#page=287)放在一起读，就能解释为什么单独打印右边的移位结果，反而可能看不见这个问题。

[修复时](https://github.com/HaibaraAIsuki/rv32i-formallab/commit/d94cdd8c4365be5062b5c279b47bb275ce49dc21)只改了断言左边的操作数。

```system-verilog
assert ($signed(result) == ($signed(a) >>> b[4:0]));
```

现在两边都按有符号数参与运算。ALU 一行也没动。

## 32 位全留下，符号还能丢吗？

假设 `s` 是有符号向量，里面还是那个 `0x8000_0000`。下面四行各自独立，哪几行右移时会把最高位的 1 复制下来？

```system-verilog
// logic signed [31:0] s = 32'sh8000_0000;
// Each line is a separate assignment to a 32-bit word.
x = s >>> 1;                   // c000_0000
x = s[31:0] >>> 1;             // 4000_0000
x = {s[31], s[30:0]} >>> 1;    // 4000_0000
x = $signed(s[31:0]) >>> 1;    // c000_0000
```

第一行和第四行。第二行的 `s[31:0]` 取了整个向量，第三行的 `{s[31], s[30:0]}` 把最高位和剩下的 31 位拼回去。两种写法都保留了每一个比特，顺序也没变，得到的表达式却都是无符号的。所以第四行把 `$signed` 放在了**切片之后**。

再往下读两条 ALU 分支，拼接出来的无符号结果恰好就是我们想要的。

```system-verilog
OP_SLT:  result = {31'b0, ($signed(a) < $signed(b))};
OP_SLTU: result = {31'b0, (a < b)};
```

给定 `a = 32'hffff_ffff`、`b = 1`，第一行问的是 −1 是否小于 1，第二行问的是 4,294,967,295 是否小于 1。比较结果只占一位。大括号把 31 个零拼到这一位前面，写回寄存器的结果分别是 `0x0000_0001` 和 `0x0000_0000`。

## 遇到三层大括号，从里面往外读

以加载一个字节为例。下面是我在测试文件里单独加的一道小题，可以先猜一下 `wide` 的值。

```system-verilog
logic [31:0] word, wide;
logic [7:0] lane;
logic [1:0] idx;

word = 32'h0080_7f01;
idx  = 2;
lane = word[8*idx +: 8];
wide = {{24{lane[7]}}, lane};
```

`+:` 右边的 8 是宽度。它让我们从第 `8*idx` 位开始，往编号更大的方向取 8 位。这里 `idx = 2`，取到的就是 `word[23:16]`，也就是 `8'h80`。这种[索引式位段选择](https://standards.ieee.org/ieee/1800/7743/)允许起点变化，宽度必须是常量。

再往里看，`{24{lane[7]}}` 表示把符号位复制 24 份。最外层的大括号把这 24 位和原来的字节拼起来，得到 `32'hffff_ff80`。尽管做了符号扩展，拼接表达式的类型仍然是无符号的。如果接下来要按有符号数右移，记得用 `$signed(wide)`。

## 用一个文件复现

把下面的代码保存为 `shift_probe.sv`。测试同时检查旧写法会失败、新写法能通过。如果旧写法意外通过了，测试也会报错。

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

在 Vivado 命令行环境里运行下面三条命令。

```sh
xvlog --sv shift_probe.sv
xelab work.shift_probe -s shift_probe_sim
xsim shift_probe_sim -runall
```

我用 Vivado Simulator 2018.3 跑出来的结果是 `result=c0000000 mixed=0 signed=1`。

## 真把 ALU 算错了，新断言能抓住吗？

这里还有个隐患。断言和电路都用了 `>>>`，两边有可能犯同一个错。为了单独算出参考值，我从输入原值出发，每移一位就做一次 `gold = {gold[31], gold[31:1]}`。这一步直接丢掉最低位，再把符号位复制一份拼到最前面。

我选了 8 个输入值，其中 4 个最高位为 1。每个输入都试遍了从 0 到 31 的移位量。旧写法把 **124 个正确结果判错了**。这个数字可以口算出来。只有最高位为 1 的那 4 个输入能区分两种右移，移 0 位时又没有区别，剩下的正好是 4 × 31 组。

修正后，256 组全部通过。接着，我故意让 ALU 执行逻辑右移 SRL，再拿算术右移 SRA 的断言去检查。结果有 124 组真的算错了，新断言全部抓到了。这次仿真只覆盖这 8 个输入值。要验证所有 32 位输入，还得另跑形式证明。

想重跑这组实验，可以把[测试文件 alu_probe.sv](/code/alu_probe.sv) 和[对应版本的 alu.sv](https://github.com/HaibaraAIsuki/rv32i-formallab/blob/d94cdd8c4365be5062b5c279b47bb275ce49dc21/rtl/alu.sv) 放在同一个目录里。

```sh
xvlog --sv alu.sv alu_probe.sv
xelab work.alu_probe -s alu_probe_sim
xsim alu_probe_sim -runall
```

```text
PASS cases=256 false_alarms=124 wrong=124 detected=124
```

下次再碰到波形里的移位结果明明正确、断言却报错的情况，我会多打印一位，把**整个比较表达式的真假**也打出来。这一位就能提醒我，回头看看 `==` 左边写了什么。
