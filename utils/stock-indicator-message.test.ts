import getStockIndicatorMessage from "@utils/stock-indicator-message";

const chai = require("chai");
const expect = chai.expect;
describe("getStockIndicatorMessage", () => {
  it("shows unparameterized low inventory message when message custom message contains no parameters", () => {
    expect(
      getStockIndicatorMessage({
        inventory_quantity: 10,
        lowInventoryWarningThreshold: 15,
        low_inventory_message: "custom_message",
      }),
    ).to.be.equal("custom_message");
  });
  it("when no custom message is passed, display a default", () => {
    expect(
      getStockIndicatorMessage({
        inventory_quantity: 10,
        lowInventoryWarningThreshold: 15,
      }),
    ).to.be.equal(`Only 10 left`);
  });
  it("if no low inventory warning is specified, assume it is 10", () => {
    expect(
      getStockIndicatorMessage({
        inventory_quantity: 5,
      }),
    ).to.be.equal(`Only 5 left`);
  });
  it("shows exactly how many left as part of a custom message when replacement parameter is supplied", () => {
    expect(
      getStockIndicatorMessage({
        inventory_quantity: 10,
        lowInventoryWarningThreshold: 15,
        low_inventory_message: "I only have {{remaining_quantity}} left",
      }),
    ).to.be.equal(`I only have 10 left`);
  });
  it("shows the exact percentage of tickets left rounded to nearest percentage", () => {
    expect(
      getStockIndicatorMessage({
        inventory_quantity: 10,
        original_inventory_quantity: 20,
        lowInventoryWarningThreshold: 15,
        low_inventory_message: "I only have {{remaining_percentage}} left",
      }),
    ).to.be.equal(`I only have 50% left`);
  });
  it("shows the exact percentage of tickets left rounded to nearest percentage", () => {
    expect(
      getStockIndicatorMessage({
        inventory_quantity: 10,
        original_inventory_quantity: 20,
        lowInventoryWarningThreshold: 15,
        low_inventory_message: "I only have {{remaining_percentage}} left",
      }),
    ).to.be.equal(`I only have 50% left`);
  });
  it("shows percentage rounded to the nearest 5%", () => {
    expect(
      getStockIndicatorMessage({
        inventory_quantity: 11,
        original_inventory_quantity: 15,
        lowInventoryWarningThreshold: 12,
        low_inventory_message:
          "I only have {{remaining_percentage_rounded_to_5}} left",
      }),
    ).to.be.equal(`I only have 75% left`);
  });
  it("show count when 5 or less, show percentage otherwise", () => {
    expect(
      getStockIndicatorMessage({
        inventory_quantity: 8,
        original_inventory_quantity: 15,
        lowInventoryWarningThreshold: 12,
        low_inventory_message:
          "I only have {{quantity_5_or_less_percentage_otherwise}} left",
      }),
    ).to.be.equal(`I only have 53% left`);
    expect(
      getStockIndicatorMessage({
        inventory_quantity: 3,
        original_inventory_quantity: 15,
        lowInventoryWarningThreshold: 12,
        low_inventory_message:
          "I only have {{quantity_5_or_less_percentage_otherwise}} left",
      }),
    ).to.be.equal(`I only have 3 left`);
  });
});
