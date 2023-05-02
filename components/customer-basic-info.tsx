import {Customer} from "../models/models";
import {
    Customer as MedusaCustomer
} from "@medusajs/medusa";
export default function CustomerBasicInfo({customer}: {customer: Customer | MedusaCustomer}) {
    if (!customer) {
        return <></>
    } else if (customer.first_name && customer.last_name) {
        return <>{customer.first_name} {customer.last_name} ({customer.email})</>
    } else {
        return <>{customer.email}</>
    }
}