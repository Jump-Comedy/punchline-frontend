import { SeatNumberGenerator } from "./seat-number-generator";
import { RowPattern, ColumnPattern } from "./seating-block";
const chai = require("chai");
const expect = chai.expect;

describe("Seat Number Generator", () => {
  describe("numeric and numeric reverse combos", () => {
    it("numeric numeric", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.NUMERIC,
        ColumnPattern.NUMERIC,
        3,
        3,
      );
      expect(gen.next()).to.deep.equal({ row: "1", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "3" });
    });
    it("numeric-reverse numeric-reverse", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.NUMERIC_REVERSE,
        ColumnPattern.NUMERIC_REVERSE,
        3,
        3,
      );
      expect(gen.next()).to.deep.equal({ row: "3", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "1" });
    });
    it("numeric numeric-reverse", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.NUMERIC,
        ColumnPattern.NUMERIC_REVERSE,
        3,
        3,
      );

      expect(gen.next()).to.deep.equal({ row: "1", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "1" });
    });
    it("numeric-reverse numeric", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.NUMERIC_REVERSE,
        ColumnPattern.NUMERIC,
        3,
        3,
      );
      expect(gen.next()).to.deep.equal({ row: "3", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "3", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "2", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "3" });
    });
  });
  describe("a-z and z-a combos", () => {
    it("a-z a-z", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.A_Z,
        ColumnPattern.A_Z,
        3,
        3,
      );

      expect(gen.next()).to.deep.equal({ row: "A", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "C" });
    });
    it("a-z z-a", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.A_Z,
        ColumnPattern.Z_A,
        3,
        3,
      );
      expect(gen.next()).to.deep.equal({ row: "A", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "A" });
    });
    it("z-a a-z", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.Z_A,
        ColumnPattern.A_Z,
        5,
        3,
      );
      expect(gen.next()).to.deep.equal({ row: "E", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "E", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "E", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "C" });
    });
    it("i is skipped when in row", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.A_Z_WITHOUT_I,
        ColumnPattern.NUMERIC,
        10,
        1,
      );
      expect(gen.next()).to.deep.equal({ row: "A", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "E", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "F", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "G", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "H", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "J", seat: "1" });
    });
    it("i is skipped when in column", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.NUMERIC,
        ColumnPattern.A_Z_WITHOUT_I,
        1,
        10,
      );
      expect(gen.next()).to.deep.equal({ row: "1", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "B" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "C" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "D" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "E" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "F" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "G" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "H" });
      expect(gen.next()).to.deep.equal({ row: "1", seat: "J" });
    });
  });
  describe("mix and match", () => {
    it("a-z numeric", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.A_Z,
        ColumnPattern.NUMERIC,
        4,
        3,
      );

      expect(gen.next()).to.deep.equal({ row: "A", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "3" });
    });
    it("z-a numeric-reverse", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.Z_A,
        ColumnPattern.NUMERIC_REVERSE,
        4,
        4,
      );
      expect(gen.next()).to.deep.equal({ row: "D", seat: "4" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "D", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "4" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "4" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "1" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "4" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "3" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "2" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "1" });
      expect(gen.getRowLabels()).to.deep.equal(["D", "C", "B", "A"]);
      expect(gen.getColumnLabels()).to.deep.equal(["4", "3", "2", "1"]);
    });
  });
  describe("Manual patterns", () => {
    it("generates manual patterns", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.MANUAL,
        ColumnPattern.MANUAL,
        3,
        3,
        "S,A,N",
        "N,A,S",
      );
      expect(gen.next()).to.deep.equal({ row: "S", seat: "N" });
      expect(gen.next()).to.deep.equal({ row: "S", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "S", seat: "S" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "N" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "S" });
      expect(gen.next()).to.deep.equal({ row: "N", seat: "N" });
      expect(gen.next()).to.deep.equal({ row: "N", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "N", seat: "S" });
    });
    it("mix and match manual", () => {
      const gen = new SeatNumberGenerator(
        RowPattern.A_Z,
        ColumnPattern.MANUAL,
        3,
        3,
        "S,A,N",
        "N,A,S",
      );
      expect(gen.next()).to.deep.equal({ row: "A", seat: "N" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "A", seat: "S" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "N" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "B", seat: "S" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "N" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "A" });
      expect(gen.next()).to.deep.equal({ row: "C", seat: "S" });
    });
    it("when column count is wrong", () => {
      expect(
        () =>
          new SeatNumberGenerator(
            RowPattern.A_Z,
            ColumnPattern.MANUAL,
            3,
            3,
            "",
            "N",
          ),
      ).to.throw("Needed 3 seat labels, got 1");
    });
    it("when row count is wrong", () => {
      expect(
        () =>
          new SeatNumberGenerator(
            RowPattern.MANUAL,
            ColumnPattern.A_Z,
            4,
            2,
            "A,B",
            "ignored",
          ),
      ).to.throw("Needed 4 row labels, got 2");
    });
  });
});
