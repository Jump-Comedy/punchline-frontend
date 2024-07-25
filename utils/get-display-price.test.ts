import { ProductVariant } from "@models/models";
import getDisplayPrice from "@utils/get-display-price";
const chai = require("chai");
const expect = chai.expect;
import dayjs from "dayjs";
dayjs.extend(require("dayjs/plugin/isBetween"));
dayjs.extend(require("dayjs/plugin/utc"));
describe("variant price details", () => {
  it("one price with no price list means it's the only price", () => {
    const variant = {
      prices: [{ amount: 200, currency_code: "cad" }],
    } as ProductVariant;
    expect(getDisplayPrice(variant, "cad")).to.deep.equal({
      price: { amount: 200, currency_code: "cad" },
      higher_price: undefined,
    });
  });
  it("multiple prices where the price list price is cheaper", () => {
    const variant = {
      prices: [
        { amount: 200, currency_code: "cad" },
        {
          amount: 100,
          currency_code: "cad",
          price_list: { name: "Cheaper Price" },
        },
      ],
    } as ProductVariant;
    expect(getDisplayPrice(variant, "cad")).to.deep.equal({
      price: {
        amount: 100,
        currency_code: "cad",
        price_list: { name: "Cheaper Price" },
      },
      higher_price: {
        amount: 200,
        currency_code: "cad",
      },
    });
  });
  it("price list is cheaper but out of a date range where start and end are specified", () => {
    const variant = {
      prices: [
        { amount: 200, currency_code: "cad" },
        {
          amount: 100,
          currency_code: "cad",
          price_list: {
            name: "Cheaper Price",
            // @ts-ignore
            starts_at: dayjs.utc().subtract(3, "d"),
            // @ts-ignore
            ends_at: dayjs.utc().subtract(1, "d"),
          },
        },
      ],
    } as ProductVariant;
    expect(getDisplayPrice(variant, "cad")).to.deep.equal({
      price: { amount: 200, currency_code: "cad" },
      higher_price: undefined,
    });
  });
  it("price list is cheaper but out of a date range where only start is specified", () => {
    const variant = {
      prices: [
        { amount: 200, currency_code: "cad" },
        {
          amount: 100,
          currency_code: "cad",
          price_list: {
            name: "Cheaper Price",
            // @ts-ignore
            starts_at: dayjs.utc().add(1, "d"),
          },
        },
      ],
    } as ProductVariant;
    expect(getDisplayPrice(variant, "cad")).to.deep.equal({
      price: { amount: 200, currency_code: "cad" },
      higher_price: undefined,
    });
  });
  it("price list is cheaper but out of a date range where only end is specified", () => {
    const variant = {
      prices: [
        { amount: 200, currency_code: "cad" },
        {
          amount: 100,
          currency_code: "cad",
          price_list: {
            name: "Cheaper Price",
            // @ts-ignore
            ends_at: dayjs.utc().subtract(1, "d"),
          },
        },
      ],
    } as ProductVariant;
    expect(getDisplayPrice(variant, "cad")).to.deep.equal({
      price: { amount: 200, currency_code: "cad" },
      higher_price: undefined,
    });
  });
  it("price list is cheaper and within date range when end date is specified", () => {
    const variant = {
      prices: [
        { amount: 200, currency_code: "cad" },
        {
          amount: 100,
          currency_code: "cad",
          price_list: {
            name: "Cheaper Price",
            // @ts-ignore
            ends_at: dayjs.utc().add(1, "d"),
          },
        },
      ],
    } as ProductVariant;
    const result = getDisplayPrice(variant, "cad");
    expect(result.price.amount).to.be.equal(100);
    expect(result.price.currency_code).to.be.equal("cad");
    expect(result.price.price_list?.name).to.be.equal("Cheaper Price");
    expect(result.higher_price?.amount).to.be.equal(200);
    expect(result.higher_price?.currency_code).to.be.equal("cad");
  });
  it("other currencies are ignored", () => {
    const variant = {
      prices: [
        { amount: 200, currency_code: "cad" },
        {
          amount: 100,
          currency_code: "usd",
          price_list: { name: "Cheaper Price" },
        },
      ],
    } as ProductVariant;
    const result = getDisplayPrice(variant, "cad");
    expect(result.price.amount).to.be.equal(200);
    expect(result.price.currency_code).to.be.equal("cad");
    expect(result.price.price_list?.name).to.be.undefined;
    expect(result.higher_price).to.be.undefined;
  });
});
