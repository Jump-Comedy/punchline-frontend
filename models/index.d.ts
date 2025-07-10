import {
  Account,
  Participant,
  ReminderNotificationStrategy,
  SeatAllocation,
  SeatingChart,
  SeatPrice,
  ServiceFeeStrategy,
  TaxStrategy,
  VariantParticipant,
} from "./models";
import {
  AdditionalCheckoutField,
  Brand,
  FeaturedProduct,
  FeaturedProductReview,
  OrderNote,
  ProductContentBlock,
} from "@models/models";
import { GiftCard, Order } from "@medusajs/medusa";

export declare module "@medusajs/medusa/dist/models/user" {
  declare interface User {
    participant: Participant;
  }
}

export declare module "@medusajs/medusa/dist/models/order" {
  declare interface Order {
    notes: OrderNote[];
  }
}

export declare module "@medusajs/medusa/dist/models/product-variant" {
  declare interface ProductVariant {
    variantParticipants: VariantParticipant[];
    seatingChart: SeatingChart;
    seatAllocations: SeatAllocation[];
    seatPrices: SeatPrice[];
    start_selling_at: Date;
    stopSellingAt: Date;
    startsAt: string;
    lowInventoryWarningThreshold: number;
    ticketsSoldCount: number;
    startsAtUtc: Date;
    serviceFeeStrategy: ServiceFeeStrategy;
    taxStrategy: TaxStrategy;
    customerPaysPrice: number;
    reminderNotificationStrategy: ReminderNotificationStrategy;
    reminderMessage: string;
    pay_what_you_like_label: string;
    is_pay_what_you_like: boolean;
    passes_and_orders: { orders: Order[]; pass: GiftCard }[];
    virtual_event_timezone: string;
    display_showtime: boolean;
    low_inventory_message: string;
    thumbnail: string;
    original_inventory_quantity: number;
    discount_codes_enabled: boolean;
    doors_info: string;
  }
}

export declare module "@medusajs/medusa/dist/models/product" {
  declare interface Product {
    account: Account;
    brand: Brand;
    displayStrategy: string;
    additionalCheckoutFields: AdditionalCheckoutField[];
    featured_reviews: FeaturedProductReview[];
    featured_products: FeaturedProduct[];
    isPass: boolean;
    reservation_option_on_checkout: boolean;
    add_to_cart_message: string;
    is_virtual: boolean;
    pass_usage_limit: number;
    rank: number;
    order_email_message: string;
    on_sale_notification_email_message: string;
    pre_sale_code: string;
    is_venue_hidden: boolean;
    is_venue_visible_on_event_page: boolean;
    is_review_enabled: boolean;
    product_content_blocks: ProductContentBlock[];
    seo_title: string;
    seo_description: string;
    seo_keywords: string;
  }
}
