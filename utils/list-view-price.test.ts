import { ProductVariant } from "@models/models";
import getListViewPrice from "@utils/list-view-price";
import dayjs from "dayjs";
dayjs.extend(require("dayjs/plugin/utc"));

const chai = require("chai");
const expect = chai.expect;

function getDateOffsetByHours(hours: number) {
  if (hours > 0) {
    // @ts-ignore
    return dayjs.utc().add(hours, "h").toDate();
  } else {
    return (
      dayjs
        // @ts-ignore
        .utc()
        .subtract(hours * -1, "h")
        .toDate()
    );
  }
}
describe("getListViewPrice", () => {
  it("returns lowest price when no special pricing available", () => {
    const result = getListViewPrice([
      {
        prices: [
          { amount: 5, currency_code: "cad" },
          { amount: 8, currency_code: "usd" },
        ],
      },
    ] as ProductVariant[]);
  });

  it("if variant is in the past, does not consider it", () => {
    const result = getListViewPrice([
      {
        prices: [
          { amount: 5, currency_code: "cad" },
          { amount: 8, currency_code: "usd" },
        ],
        // @ts-ignore
        startsAtUtc: getDateOffsetByHours(-5),
      },
      {
        prices: [
          { amount: 10, currency_code: "cad" },
          { amount: 12, currency_code: "usd" },
        ],
      },
    ] as ProductVariant[]);
    expect(result.amount).to.be.equal(10);
  });

  it("if variant has a date-bound price list which is out of range, do not consider it", () => {
    const result = getListViewPrice([
      {
        prices: [
          {
            amount: 5,
            currency_code: "cad",
            price_list: {
              starts_at: getDateOffsetByHours(-50),
              ends_at: getDateOffsetByHours(-45),
            },
          },
          { amount: 8, currency_code: "usd" },
        ],
      },
    ] as ProductVariant[]);
    expect(result.amount).to.be.equal(8);
  });
  it("if variant has a start date for a price list in the future, don't consider it", () => {
    const result = getListViewPrice([
      {
        prices: [
          {
            amount: 5,
            currency_code: "cad",
            price_list: {
              starts_at: getDateOffsetByHours(10),
            },
          },
          { amount: 8, currency_code: "usd" },
        ],
      },
    ] as ProductVariant[]);
    expect(result.amount).to.be.equal(8);
  });
  it("if variant has a end date for a price list in the past, don't consider it", () => {
    const result = getListViewPrice([
      {
        prices: [
          {
            amount: 5,
            currency_code: "cad",
            price_list: {
              ends_at: getDateOffsetByHours(-10),
            },
          },
          { amount: 8, currency_code: "usd" },
        ],
      },
    ] as ProductVariant[]);
    expect(result.amount).to.be.equal(8);
  });
});
