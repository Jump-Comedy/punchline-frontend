import { Customer } from "../models/models";
import { Customer as MedusaCustomer } from "@medusajs/medusa";
export default function CustomerBasicInfo({
  customer,
  avoidEmail,
  modernDisplay = false,
}: {
  customer: Customer | MedusaCustomer;
  avoidEmail?: boolean;
  modernDisplay?: boolean;
}) {
  if (!customer) {
    return <></>;
  } else if (customer.first_name && customer.last_name) {
    return (
      <>
        {modernDisplay ? (
          <div className={"flex flex-col"}>
            <div>
              {customer.last_name}, {customer.first_name}
              {avoidEmail &&
                !customer.last_name &&
                !customer.first_name &&
                customer.email}
            </div>
            {avoidEmail ? (
              ""
            ) : (
              <div className={"text-xs text-gray-500"}>{customer.email}</div>
            )}
          </div>
        ) : (
          <>
            {customer.last_name}, {customer.first_name}{" "}
            {avoidEmail ? "" : `(${customer.email})`}
          </>
        )}
      </>
    );
  } else {
    return <>{customer.email}</>;
  }
}
