"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { useGetProductQuery, useUpdateEventMutation } from "@store/apiSlice";
import { useAppDispatch } from "@store/store";
import { addError, addSuccess } from "@store/messages-slice";
import { useMedusa } from "@hooks/medusa";
import {
  EventFormFields,
  EventValues,
  multiplyAmountsBy100AndConvertNumbers,
} from "@components/forms/event-form-fields";
import { Product, ReminderNotificationStrategy } from "@models/models";
import { scrollToTop } from "@utils/scroll-to-top";
import { formatDate } from "@utils/date";
import dayjs from "dayjs";
import { validateImage } from "@utils/validate-image";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import { isUtcShowtimeInFuture } from "@components/variant-info";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { useFeatureFlagEnabled } from "posthog-js/react";
import EventEdit from "@components/event-edit";

export default function Page({ params }: any) {
  const [updateEvent] = useUpdateEventMutation();
  const dispatch = useAppDispatch();
  const { medusa } = useMedusa();
  const v2_create_event_flag_enabled = useFeatureFlagEnabled("v2_create_event");

  const { data: product, refetch } = useGetProductQuery(params.productId);
  const [initialValues, setInitialValues] = useState<EventValues>();

  const update = async (values: EventValues) => {
    try {
      // only if new image uploaded which is when the value is an object
      // representing the file input
      if (!(await validateImage(dispatch, medusa, values))) return;
      const event = await updateEvent({
        productId: params.productId,
        product: multiplyAmountsBy100AndConvertNumbers(values),
      }).unwrap();
      setInitialValues(productToInitialValues(event));
      dispatch(
        addSuccess(
          <div>
            Event updated -{" "}
            <a target={"_blank"} className={"link"} href={`/e/${event.handle}`}>
              view event in new window
            </a>
          </div>,
        ),
      );
      scrollToTop();
    } catch (e: any) {
      dispatch(addError(e.data.error));
      window.scrollTo(0, 0);
    }
  };

  const productToInitialValues = (product: Product): EventValues => {
    return {
      id: product.id,
      is_virtual: product.is_virtual,
      description: product.description as string,
      status: product.status,
      accountId: product.account.id,
      add_to_cart_message: product.add_to_cart_message,
      thumbnail: product.thumbnail
        ? product.thumbnail
        : "https://i.imgur.com/Z4mnGwR.png",
      title: product.title,
      currencyCode: product.variants[0].prices[0].currency_code,
      venue: product.venue,
      handle: product.handle,
      productCategoryId:
        product.categories && product.categories.length !== 0
          ? product.categories.map((c) => c.id)
          : [],
      participantEmail: "",
      participantName: "",
      providerPlaceId: product.venue.id,
      paymentStrategy: product.paymentStrategy,
      orderCount: product.orderCount,
      isTaxable: product.isTaxable,
      eligibleForContestGiveaway: product.eligibleForContestGiveaway,
      availableAt: product.availableAt
        ? new Date(product.availableAt)
        : undefined,
      externalOrderUrl: product.externalOrderUrl,
      createdByUserId: product.createdBy.id,
      lowInventoryMessage: product.lowInventoryMessage,
      shows: product.variants
        .map((v) => {
          return {
            id: v.id,
            hideDetails:
              v.startsAtUtc &&
              !isUtcShowtimeInFuture(v.startsAtUtc) &&
              product.variants.length > 2,
            serviceFeeStrategy: v.serviceFeeStrategy,
            taxStrategy: v.taxStrategy,
            customerPaysPrice: v.customerPaysPrice,
            is_pay_what_you_like: v.is_pay_what_you_like,
            pay_what_you_like_label: v.pay_what_you_like_label,
            stopSellingAt: v.stopSellingAt
              ? new Date(v.stopSellingAt)
              : undefined,
            ticketsSoldCount: v.ticketsSoldCount,
            price: (v.prices.find((p) => !p.price_list) as any).amount / 100, // first price without a price list
            lowInventoryWarningThreshold: v.lowInventoryWarningThreshold
              ? v.lowInventoryWarningThreshold
              : 10,
            prices: v.prices,
            title:
              v.title !== formatDate(new Date(v.startsAt).toString())
                ? v.title
                : "",
            startDateTime: v.startsAt,
            startDateTimeDate: new Date(v.startsAt),
            variantId: v.id,
            originalInventoryQuantity:
              v.inventory_quantity + v.ticketsSoldCount,
            seatingChartId: v.seatingChart ? v.seatingChart.id : undefined,
            participants: v.variantParticipants
              .filter((vp) => vp.role !== "headliner")
              .map((vp) => vp.participant),
            headliners: v.variantParticipants
              .filter((vp) => vp.role === "headliner")
              .map((vp) => vp.participant),
            reminderNotificationStrategy: v.reminderNotificationStrategy
              ? v.reminderNotificationStrategy.toString()
              : ReminderNotificationStrategy.DO_NOT_SEND.toString(),
            reminderMessage: v.reminderMessage,
          };
        })
        .sort((a, b) =>
          dayjs(a.startDateTimeDate).isAfter(b.startDateTimeDate) ? 1 : -1,
        ),
    };
  };

  useEffect(() => {
    if (!product) return;
    const load = async () => {
      setInitialValues(productToInitialValues(product));
    };
    load();
  }, [product]);

  if (!initialValues || !product) return <>Loading...</>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLastItem text={`Editing ${initialValues.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Edit Event"}>
        <EventTabs activeId={"edit"} product={product} />
      </PageNameNew>
      {v2_create_event_flag_enabled ? (
        <EventEdit product={product} onSave={() => refetch()} />
      ) : (
        <EventFormFields
          onSubmit={update}
          submitButtonText={"Update Event"}
          initialValues={initialValues}
        />
      )}
    </>
  );
}
