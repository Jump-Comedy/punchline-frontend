import Tabs, {Tab} from "./tabs";
import {Product} from "../models/models";


type EventTabsProps = {
    activeId: string
    product: Product
}
export function EventTabs({product, activeId}: EventTabsProps) {

    const tabs: Tab[] = [
        {id: 'edit', href: `/admin/events/${product.id}/edit`, name: 'Edit Event'},
        {id: 'orders', href: `/admin/events/${product.id}/orders`, name: 'Orders'},
        {id: 'tickets', href: `/admin/events/${product.id}/tickets`, name: 'Tickets'},
        {id: 'content-blocks', href: `/admin/events/${product.id}/content-blocks`, name: 'Cards'},
        {id: 'discounts', href: `/admin/events/${product.id}/discounts`, name: 'Promo Codes'},
        {id: 'email', href: `/admin/events/${product.id}/email`, name: 'Send Email'},
        {id: 'draft-orders', href: `/admin/events/${product.id}/draft-orders`, name: 'Purchase Invites'},
        {id: 'reviews', href: `/admin/events/${product.id}/reviews`, name: 'Reviews'},
        {id: 'reviews', href: `/admin/events/${product.id}/discounts`, name: 'Discounts'},
        {id: 'notifications', href: `/admin/events/${product.id}/notifications`, name: 'Notifications'},
        {id: 'analytics', href: `/admin/events/${product.id}/analytics`, name: 'Analytics'},
        {id: 'scan', href: `/admin/events/${product.id}/scan`, name: 'Scan Tickets'},
    ]
    if (product.gigSheetTemplates.length) {
        tabs.splice(4, 0, {id: 'gig-sheets', href: `/admin/events/${product.id}/gig-sheets?templateId=${product.gigSheetTemplates.map(t => t.id).join(",")}`, name: 'Gig Sheets'})
    }
    const withActive = tabs.map(t => t.id === activeId ? {...t, active: true} : t)
    console.log("ig sheet tem ", product.gigSheetTemplates)

    return <Tabs tabs={withActive}/>
}