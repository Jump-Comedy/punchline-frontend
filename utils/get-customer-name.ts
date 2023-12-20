import {Customer} from "@medusajs/medusa";
import _ from "lodash";
// kind of duplicate from backend
export default function (customer: Customer): string {
    if (!_.isEmpty(customer.first_name) && !_.isEmpty(customer.last_name)) {
        return `${customer.last_name.trim()}, ${customer.first_name.trim()}`
    } else if (!_.isEmpty(customer.first_name)) {
        return `${customer.first_name.trim()}`
    } else if (!_.isEmpty(customer.last_name)) {
        return `${customer.last_name.trim()}`
    } else {
        return customer.email.trim()
    }
}
