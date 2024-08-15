import { Cart } from "@medusajs/medusa";
import _ from "lodash";
import { number, string } from "yup";

export function getAdditionalCheckoutFields(
  cart: Cart,
  values: Record<string, string>,
) {
  const additionalCheckoutFields = uniqueAdditionalCheckoutFields(cart).map(
    (f) => {
      return {
        id: f.id,
        name: f.name,
        value: _.get(values, f.id),
        validation_schema: f.validation_schema,
      };
    },
  );
  for (const field of additionalCheckoutFields) {
    if (field.validation_schema?.rules) {
      let schema;
      if (field.validation_schema.rules.includes("number")) {
        schema = number().typeError(`${field.name} must be a number.`);
        schema.validateSync(field.value);
      }
      if (field.validation_schema.rules.includes("required")) {
        schema = string().required(`${field.name} is required.`);
        schema.validateSync(field.value);
      }
      if (field.validation_schema.rules.includes("positive")) {
        schema = number().positive(`${field.name} must be a positive number.`);
        schema.validateSync(field.value);
      }
      if (field.validation_schema.rules.includes("integer")) {
        schema = number().positive(
          `${field.name} must be an number with no decimal places.`,
        );
        schema.validateSync(field.value);
      }
    }
  }
  return additionalCheckoutFields;
}
export function uniqueAdditionalCheckoutFields(cart: Cart) {
  return _.uniqBy(
    cart.items.flatMap((i) =>
      i.variant.product.additionalCheckoutFields.concat(
        i.variant.product.account.additionalCheckoutFields,
      ),
    ),
    (f) => f.id,
  ).filter((item) => item.is_enabled);
}
