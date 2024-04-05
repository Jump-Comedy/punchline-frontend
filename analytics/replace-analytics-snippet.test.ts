import { replaceAnalyticsCode } from "./replace-analytics-snippet";
import { Order } from "@medusajs/medusa";

export {};

const chai = require("chai");
const expect = chai.expect;
describe("replaceAnalyticsCode", function () {
  it("replaced order parameters", () => {
    const order = {
      subtotal: 5000,
      currency_code: "cad",
    } as Order;
    expect(replaceAnalyticsCode("|FBQ_REPLACEMENT_TOKEN|", order)).to.be.equals(
      "|fbq('track', 'Purchase', {value: 50, currency: 'CAD'});|",
    );
  });
  it("replaced order parameters outside of FBQ", () => {
    const order = {
      subtotal: 5000,
      currency_code: "cad",
    } as Order;
    expect(
      replaceAnalyticsCode("|FBQ_REPLACEMENT_TOKEN|AMOUNT|CURRENCY", order),
    ).to.be.equals(
      "|fbq('track', 'Purchase', {value: 50, currency: 'CAD'});|50|CAD",
    );
  });
  it("empty fb called when no order present", () => {
    expect(
      replaceAnalyticsCode("|FBQ_REPLACEMENT_TOKEN|", undefined),
    ).to.be.equals("||");
  });
  it("multiple values are replaced", () => {
    expect(
      replaceAnalyticsCode(
        "|FBQ_REPLACEMENT_TOKEN|FBQ_REPLACEMENT_TOKEN|",
        undefined,
      ),
    ).to.be.equals("|||");
  });
});
