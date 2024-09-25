import { getSpinResultIndex } from "@utils/spin-wheel-prize-picker";
import { Prize } from "@models/models";

const expect = require("chai").expect;
const options = [
  { segmentText: "Prize 1" },
  { segmentText: "" },
  { segmentText: "Prize 2" },
];
const prizes: Prize[] = [
  { id: 1, name: "Prize 1" },
  { id: 2, name: "Prize 2" },
] as Prize[];
describe("prize picking", () => {
  it("won when two prizes available and first one is won", () => {
    const winning_prize_id = 1;
    expect(getSpinResultIndex(options, winning_prize_id, prizes)).to.be.equals(
      0,
    );
  });
  it("won when two prizes available and second one is won", () => {
    const winning_prize_id = 2;
    expect(getSpinResultIndex(options, winning_prize_id, prizes)).to.be.equals(
      2,
    );
  });
  it("lost when two prizes were available", () => {
    const winning_prize_id = undefined;
    expect(getSpinResultIndex(options, winning_prize_id, prizes)).to.be.equals(
      1,
    );
  });
});
