import Tabs, {Tab} from "./tabs";
import {ROLE_ADMIN, useAdminUser} from "../hooks/admin-user";
import {useEffect} from "react";

const tabs: Tab[] = [
    {id: 'setup-stripe', href: '/admin/stripe/payment-account', name: 'Setup Stripe'},
    {id: 'cash-out', href: '/admin/stripe/pay-by-product', name: 'Cash Out'},
    {id: 'payment-history', href: '/admin/stripe/transfers', name: 'Payment History'}
]
type PaymentTabsProps = {
    activeId: string
}
export function PaymentTabs({activeId}: PaymentTabsProps) {
    const {hasRole} = useAdminUser()

    if (hasRole(ROLE_ADMIN) && !tabs.find(t => t.id === 'pay-people')) {
        tabs.push({id: 'pay-people', href: '/admin/stripe/payable-users', name: 'Pay People'})
    }

    const withActive = tabs.map(t => t.id === activeId ? {...t, active: true} : t)
    return <Tabs tabs={withActive}/>
}