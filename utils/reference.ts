import {SendSaleNotificationsStrategy} from "../models/models";

export const PAYMENT_STRATEGIES = [{
    id: 'instant-payments',
    name: 'Every order is immediately paid out'
}, {id: 'skip-destination-account', name: 'One-time payment at the end'}, {id: 'hold', name: 'Hold my payments for me for now'}]

export const SEND_SALE_NOTIFICATIONS_STRATEGIES = [{
    id: SendSaleNotificationsStrategy.SEND,
    name: 'Send'
}, {id: SendSaleNotificationsStrategy.DO_NOT_SEND, name: 'Do not send'}]