import { Cart } from "@medusajs/medusa";
import { getAdditionalCheckoutFields } from "@utils/additional-field-validator";
import { AdditionalCheckoutField } from "@models/models";
function createCartWithAdditionalFields(fields: AdditionalCheckoutField[]) {
  return {
    items: [
      {
        variant: {
          product: {
            additionalCheckoutFields: fields,
          },
        },
      },
    ],
  } as Cart;
}
describe("additional checkout field validation", () => {
  it("validates a required positive number", () => {
    const cart = createCartWithAdditionalFields([
      {
        id: "id",
        name: "test",
        type: "number",
        validation_schema: { rules: ["number"] },
      },
    ]);
    const f = () => getAdditionalCheckoutFields(cart, { id: "abc" });
    expect(f).toThrow("test must be a number");
  });
  it("validates the required aspect of a requited positive number", () => {
    const cart = createCartWithAdditionalFields([
      {
        id: "id",
        name: "test",
        type: "number",
        validation_schema: { rules: ["required", "number"] },
      },
    ]);
    const f = () =>
      getAdditionalCheckoutFields(cart, { id: undefined as unknown as string });
    expect(f).toThrow("test is required.");
  });
  it("validates the positive aspect of a requited positive number", () => {
    const cart = createCartWithAdditionalFields([
      {
        id: "id",
        name: "test",
        type: "number",
        validation_schema: { rules: ["positive", "number"] },
      },
    ]);
    const f = () => getAdditionalCheckoutFields(cart, { id: "-98" });
    expect(f).toThrow("test must be a positive number.");
  });
  it("positive numbers are allowed", () => {
    const cart = createCartWithAdditionalFields([
      {
        id: "id",
        name: "test",
        type: "number",
        validation_schema: { rules: ["required", "positive", "number"] },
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
        validation_schema: undefined as unknown as any,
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
        validation_schema: { aaa: "hi" } as any,
      },
    ]);
    getAdditionalCheckoutFields(cart, { id: "invalid" });
  });
});
