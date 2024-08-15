import { Cart } from "@medusajs/medusa";
import {
  getAdditionalCheckoutFields,
  uniqueAdditionalCheckoutFields,
} from "@utils/additional-field-validator";
import { AdditionalCheckoutField } from "@models/models";
const chai = require("chai");
const expect = chai.expect;
function createCartWithAdditionalFields(
  fields: AdditionalCheckoutField[],
  accountFields: AdditionalCheckoutField[] = [],
) {
  return {
    items: [
      {
        variant: {
          product: {
            additionalCheckoutFields: fields,
            account: {
              additionalCheckoutFields: accountFields,
            },
          },
        },
      },
    ],
  } as Cart;
}
describe("additional checkout field validation", () => {
  describe("getAdditionalCheckoutFields", () => {
    it("validates a required number", () => {
      const cart = createCartWithAdditionalFields([
        {
          id: "id",
          name: "test",
          type: "number",
          display_order: 0,
          validation_schema: { rules: ["number"] },
          is_enabled: true,
        },
      ]);
      const f = () => getAdditionalCheckoutFields(cart, { id: "abc" });
      expect(f).to.throw("test must be a number");
    });
    it("validates the required aspect of a requited positive number", () => {
      const cart = createCartWithAdditionalFields([
        {
          id: "id",
          name: "test",
          type: "number",
          display_order: 0,
          validation_schema: { rules: ["required", "number"] },
          is_enabled: true,
        },
      ]);
      const f = () =>
        getAdditionalCheckoutFields(cart, {
          id: "abc",
        });
      expect(f).to.throw("test must be a number.");
    });
    it("validates the number aspect of a required number", () => {
      const cart = createCartWithAdditionalFields([
        {
          id: "id",
          name: "test",
          type: "number",
          display_order: 0,
          validation_schema: { rules: ["required", "number"] },
          is_enabled: true,
        },
      ]);
      const f = () =>
        getAdditionalCheckoutFields(cart, {
          id: undefined as unknown as string,
        });
      expect(f).to.throw("test is required.");
    });
    it("validates the positive aspect of a positive number", () => {
      const cart = createCartWithAdditionalFields([
        {
          id: "id",
          name: "test",
          type: "number",
          display_order: 0,
          validation_schema: { rules: ["positive", "number"] },
          is_enabled: true,
        },
      ]);
      const f = () => getAdditionalCheckoutFields(cart, { id: "-98" });
      expect(f).to.throw("test must be a positive number.");
    });
    it("positive numbers are allowed", () => {
      const cart = createCartWithAdditionalFields([
        {
          id: "id",
          name: "test",
          type: "number",
          display_order: 0,
          validation_schema: { rules: ["required", "positive", "number"] },
          is_enabled: true,
        },
      ]);
      getAdditionalCheckoutFields(cart, { id: "999" });
    });
    it("when no validation schema found, do nothing", () => {
      const cart = createCartWithAdditionalFields([
        {
          id: "id",
          name: "test",
          type: "number",
          display_order: 0,
          validation_schema: undefined as unknown as any,
          is_enabled: true,
        },
      ]);
      getAdditionalCheckoutFields(cart, { id: "invalid" });
    });
    it("when weird format found, do nothing", () => {
      const cart = createCartWithAdditionalFields([
        {
          id: "id",
          name: "test",
          type: "number",
          display_order: 0,
          validation_schema: { aaa: "hi" } as any,
          is_enabled: true,
        },
      ]);
      getAdditionalCheckoutFields(cart, { id: "invalid" });
    });
  });
  describe("uniqueAdditionalCheckoutFields", () => {
    it("when fields are disabled, do not return them", () => {
      const cart = createCartWithAdditionalFields([
        {
          id: "id1",
          name: "test1",
          type: "number",
          display_order: 0,
          validation_schema: { rules: [] },
          is_enabled: false,
        },
        {
          id: "id2",
          name: "test2",
          type: "number",
          display_order: 0,
          validation_schema: { rules: [] },
          is_enabled: true,
        },
      ]);
      const result = uniqueAdditionalCheckoutFields(cart);
      expect(result.length).to.be.equals(1);
      expect(result[0].name).to.be.equals("test2");
    });
    it("account level checkout fields are included", () => {
      const cart = createCartWithAdditionalFields(
        [
          {
            id: "id1",
            name: "test1",
            type: "number",
            display_order: 0,
            validation_schema: { rules: [] },
            is_enabled: true,
          },
        ],
        [
          {
            id: "id2",
            name: "test2",
            type: "number",
            display_order: 0,
            validation_schema: { rules: [] },
            is_enabled: true,
          },
        ],
      );
      const result = uniqueAdditionalCheckoutFields(cart);
      expect(result.length).to.be.equals(2);
      expect(result[0].name).to.be.equals("test1");
      expect(result[1].name).to.be.equals("test2");
    });
    it("unique field ids are considered across product and account level", () => {
      const cart = createCartWithAdditionalFields(
        [
          {
            id: "id1",
            name: "test1",
            type: "number",
            display_order: 0,
            validation_schema: { rules: [] },
            is_enabled: true,
          },
        ],
        [
          {
            id: "id1",
            name: "test2",
            type: "number",
            display_order: 0,
            validation_schema: { rules: [] },
            is_enabled: true,
          },
        ],
      );
      const result = uniqueAdditionalCheckoutFields(cart);
      expect(result.length).to.be.equals(1);
      expect(result[0].name).to.be.equals("test1");
    });
  });
});
