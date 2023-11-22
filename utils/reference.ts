import {MarketingStrategy, ReviewEmailStrategy, SendSaleNotificationsStrategy} from "../models/models";

export const PAYMENT_STRATEGIES = [{
    id: 'instant-payments',
    name: 'Every order is immediately paid out'
}, {id: 'skip-destination-account', name: 'One-time payment at the end'}, {id: 'hold', name: 'Hold my payments for me for now'}]

export const SEND_SALE_NOTIFICATIONS_STRATEGIES = [{
    id: SendSaleNotificationsStrategy.SEND,
    name: 'Send'
}, {id: SendSaleNotificationsStrategy.DO_NOT_SEND, name: 'Do not send'}]

export const REVIEW_EMAIL_STRATEGIES = [
    {id: ReviewEmailStrategy.SEND_DEFAULT, name: "Send Default Email"},
    {id: ReviewEmailStrategy.SEND_CUSTOM, name: "Send Custom Email"},
    {id: ReviewEmailStrategy.DO_NOT_SEND, name: "Do Not Send "},
]

export const MARKETING_STRATEGIES = [
    {id: MarketingStrategy.OPT_IN, name: "Customer has to opt-in during checkout"},
    {id: MarketingStrategy.ADD_AUTOMATICALLY, name: "Automatically add to mailing list"},
]

export enum ReportingTimeIntervalValues {
    DAILY = "daily",
    WEEKLY = "weekly",
    MONTHLY = "monthly",
    QUARTERLY = "quarterly"
}

export const REPORTING_TIME_INTERVALS = [
    {id: ReportingTimeIntervalValues.DAILY , name: "Daily"},
    {id: ReportingTimeIntervalValues.WEEKLY, name: "Weekly"},
    {id: ReportingTimeIntervalValues.MONTHLY, name: "Monthly"},
    {id: ReportingTimeIntervalValues.QUARTERLY, name: "Quarterly"}
]

