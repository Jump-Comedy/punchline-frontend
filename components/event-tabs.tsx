import Tabs, {Tab} from "./tabs";
import {ROLE_ADMIN, useAdminUser} from "../hooks/admin-user";


type EventTabsProps = {
    activeId: string
    productId: string
}
export function EventTabs({activeId, productId}: EventTabsProps) {

    const tabs: Tab[] = [
        {id: 'edit', href: `/admin/events/${productId}/edit`, name: 'Edit Event'},
        {id: 'orders', href: `/admin/events/${productId}/orders`, name: 'Orders'},
        {id: 'tickets', href: `/admin/events/${productId}/tickets`, name: 'Tickets'},
        {id: 'content-blocks', href: `/admin/events/${productId}/content-blocks`, name: 'Cards'},
        {id: 'discounts', href: `/admin/events/${productId}/discounts`, name: 'Promo Codes'},
        {id: 'email', href: `/admin/events/${productId}/email`, name: 'Send Email'},
        {id: 'draft-orders', href: `/admin/events/${productId}/draft-orders`, name: 'Purchase Invites'},
        {id: 'reviews', href: `/admin/events/${productId}/reviews`, name: 'Reviews'},
        {id: 'notifications', href: `/admin/events/${productId}/notifications`, name: 'Notifications'},
        {id: 'analytics', href: `/admin/events/${productId}/analytics`, name: 'Analytics'},
        {id: 'scan', href: `/admin/events/${productId}/scan`, name: 'Scan Tickets'},
    ]
    const withActive = tabs.map(t => t.id === activeId ? {...t, active: true} : t)
    return <Tabs tabs={withActive}/>
}