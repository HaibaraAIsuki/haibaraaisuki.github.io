// Compile with rtl/alu.sv from HaibaraAIsuki/rv32i-formallab at
// d94cdd8c4365be5062b5c279b47bb275ce49dc21. Run alu_probe as the top.
module alu_probe;
  localparam logic [3:0] SRL = 4'd6, SRA = 4'd7,
                         SLT = 4'd8, SLTU = 4'd9;
  logic [31:0] a, b;
  logic [3:0] op;
  wire [31:0] result;
  int total, false_alarms, wrong_results, detected;
  alu dut (.a(a), .b(b), .op(op), .result(result));

  task automatic exercise(input logic [31:0] word);
    logic [31:0] gold, logical_gold;
    logic signed [31:0] s;
    logic [31:0] full, slice, joined, recast;
    logic mixed_ok, signed_ok;

    a = word;
    s = word;
    gold = word;
    logical_gold = word;
    for (int n = 0; n < 32; n++) begin
      b = n;
      op = SRA;
      #1;  // Allow the combinational DUT to settle.
      mixed_ok  = (result == ($signed(a) >>> b[4:0]));
      signed_ok = ($signed(result) == ($signed(a) >>> b[4:0]));
      if (result !== gold || signed_ok !== 1'b1)
        $fatal(1, "SRA a=%h n=%0d result=%h gold=%h", a, n, result, gold);
      if (mixed_ok !== !(a[31] && n != 0))
        $fatal(1, "Unexpected mixed comparison a=%h n=%0d", a, n);
      if (!mixed_ok) false_alarms++;
      total++;

      // Same bits, different expression types.
      full   = s >>> b[4:0];
      slice  = s[31:0] >>> b[4:0];
      joined = {s[31], s[30:0]} >>> b[4:0];
      recast = $signed(s[31:0]) >>> b[4:0];
      if (full !== gold || slice !== logical_gold ||
          joined !== logical_gold || recast !== gold)
        $fatal(1, "Part-select or concatenation a=%h n=%0d", a, n);

      // Negative control. Feed SRL to the SRA check on purpose.
      op = SRL;
      #1;
      if (result !== logical_gold) $fatal(1, "SRL a=%h n=%0d", a, n);
      if (result !== gold) begin
        wrong_results++;
        if (($signed(result) == ($signed(a) >>> b[4:0])) === 1'b0)
          detected++;
      end

      // Independently construct the next two reference words, one bit at a time.
      gold = {gold[31], gold[31:1]};
      logical_gold = {1'b0, logical_gold[31:1]};
    end
  endtask

  initial begin
    logic [31:0] word, wide;
    logic [7:0] lane;
    logic [1:0] idx;

    word = 32'h0080_7f01;
    idx  = 2;
    lane = word[8*idx +: 8];
    wide = {{24{lane[7]}}, lane};
    if (lane !== 8'h80 || wide !== 32'hffff_ff80)
      $fatal(1, "Byte selection or sign extension");

    total = 0;
    false_alarms = 0;
    wrong_results = 0;
    detected = 0;
    exercise(32'h0000_0000);
    exercise(32'h0000_0001);
    exercise(32'h1234_5678);
    exercise(32'h7fff_ffff);
    exercise(32'h8000_0000);
    exercise(32'h8000_0001);
    exercise(32'hdead_beef);
    exercise(32'hffff_ffff);
    if (total != 256 || false_alarms != 124 ||
        wrong_results != 124 || detected != wrong_results)
      $fatal(1, "Unexpected coverage or detection count");

    a = 32'hffff_ffff;
    b = 32'd1;
    op = SLT;
    #1;
    if (result !== 32'd1) $fatal(1, "SLT");
    op = SLTU;
    #1;
    if (result !== 32'd0) $fatal(1, "SLTU");
    $display("PASS cases=%0d false_alarms=%0d wrong=%0d detected=%0d",
             total, false_alarms, wrong_results, detected);
    $finish;
  end
endmodule
