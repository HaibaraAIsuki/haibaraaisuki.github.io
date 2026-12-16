// Run as a standalone simulation. Each section matches the syntax notes.
module syntax_notes;
  logic [7:0] a, b;
  logic signed [7:0] s;
  logic [7:0] mem [0:3];
  logic clk, sel;
  logic [7:0] next, q1, q2, mask, lane, top, x1, x2, x3, x4;
  logic both, all_a, any_a;
  logic [31:0] word, zero_ext, sign_ext, src, result;
  logic [1:0] idx;
  logic [4:0] shamt;
  wire [7:0] y;
  assign y = sel ? a : b;

  always_comb begin
    next = b;
    if (sel) next = a;
  end

  always_ff @(posedge clk) begin
    q1 <= next;
    q2 <= q1;
  end

  initial begin
    clk = 0;
    sel = 0;
    a = 8'b1100_0000;
    b = 8'b0011_0000;

    mask  = a & b;    // 8'b0000_0000
    both  = a && b;   // 1'b1
    all_a = &a;       // 1'b0
    any_a = |a;       // 1'b1
    if (mask !== 8'h00 || {both, all_a, any_a} !== 3'b101)
      $fatal(1, "AND and reduction operators");
    mem[2] = a;
    if (mem[2][7] !== 1'b1) $fatal(1, "Array access");

    #1;
    if (y !== b || next !== b) $fatal(1, "Select b");
    clk = 1;
    #1;
    if (q1 !== b) $fatal(1, "First edge");
    clk = 0;
    sel = 1;
    #1;
    if (y !== a || next !== a) $fatal(1, "Select a");
    clk = 1;
    #1;
    if (q1 !== a || q2 !== b) $fatal(1, "Second edge");

    word = 32'h0080_7f01;
    idx  = 2;
    lane = word[8*idx +: 8];  // word[23:16] = 8'h80
    top  = word[23 -: 8];     // word[23:16] = 8'h80
    if (lane !== 8'h80 || top !== 8'h80) $fatal(1, "Byte selection");
    zero_ext = {24'b0, lane};          // 32'h0000_0080
    sign_ext = {{24{lane[7]}}, lane};  // 32'hffff_ff80
    if (zero_ext !== 32'h80) $fatal(1, "Zero extension");
    assert (sign_ext == 32'hffff_ff80)
      else $fatal(1, "Sign extension failed");

    s = 8'sh80;                   // -128
    x1 = s >> 1;                  // 8'h40
    x2 = s >>> 1;                 // 8'hc0
    x3 = s[7:0] >>> 1;            // 8'h40
    x4 = $signed(s[7:0]) >>> 1;   // 8'hc0
    if ({x1, x2, x3, x4} !== 32'h40c0_40c0) $fatal(1, "Right shifts");

    src = 32'h8000_0000;
    shamt = 5'd1;
    result = $signed(src) >>> shamt;
    assert ($signed(result) == ($signed(src) >>> shamt));
    if (result !== 32'hc000_0000) $fatal(1, "Signed shift");
    if ((result == ($signed(src) >>> shamt)) !== 1'b0)
      $fatal(1, "Expected the mixed comparison to fail");
    $display("PASS syntax_notes");
    $finish;
  end
endmodule
