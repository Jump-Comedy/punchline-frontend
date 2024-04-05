import { Customer } from "../models/models";
import { Customer as MedusaCustomer } from "@medusajs/medusa";
export default function CustomerBasicInfo({
  customer,
  avoidEmail,
}: {
  customer: Customer | MedusaCustomer;
  avoidEmail?: boolean;
}) {
  if (!customer) {
    return <></>;
  } else if (customer.first_name && customer.last_name) {
    return (
      <>
        {customer.last_name}, {customer.first_name}{" "}
        {avoidEmail ? "" : `(${customer.email})`}
      </>
    );
  } else {
    return <>{customer.email}</>;
  }
}
