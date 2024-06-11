"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import {
  useAddEventMutation,
  useGetProductCategoriesForUserQuery,
} from "@store/apiSlice";
import { useAppDispatch } from "@store/store";
import { addError, addSuccess } from "@store/messages-slice";
import { useMedusa } from "@hooks/medusa";
import {
  EventFormFields,
  EventValues,
  multiplyAmountsBy100AndConvertNumbers,
} from "@components/forms/event-form-fields";
import { useRouter } from "next/navigation";
import { validateImage } from "@utils/validate-image";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page() {
  const { data: productCategories = [] } = useGetProductCategoriesForUserQuery({
    topLevel: false,
  });
  const [addEvent] = useAddEventMutation();
  const dispatch = useAppDispatch();
  const { medusa } = useMedusa();
  const router = useRouter();
  const [initialValues, setInitialValues] = useState<EventValues>();
  const account = useSelector(selectAccount);

  useEffect(() => {
    if (!account) return;
    setInitialValues({
      is_virtual: false,
      currencyCode: "cad",
      title: "",
      description: "",
      shows: [
        {
          ticketsSoldCount: 0,
          originalInventoryQuantity: 100,
          lowInventoryWarningThreshold: 10,
          headliners: [],
          startDateTimeDate: new Date(),
          startDateTime: "",
          title: "",
          price: 10,
          variantId: "",
          participants: [],
          reminderNotificationStrategy: account.reminderNotificationStrategy,
          is_pay_what_you_like: false,
        },
      ],
      thumbnail: "https://i.imgur.com/Z4mnGwR.png",
      status: "draft",
      accountId: "",
      productCategoryId: [],
      participantName: "",
      participantEmail: "",
      handle: null,
      orderCount: 0,
      isTaxable: account.chargeTaxesByDefault,
      paymentStrategy: account.paymentStrategy
        ? account.paymentStrategy
        : "instant-payments",
      eligibleForContestGiveaway: true,
    });
  }, [account]);

  const createEvent = async (values: EventValues) => {
    try {
      if (!(await validateImage(dispatch, medusa, values))) return;
      const event = await addEvent(
        multiplyAmountsBy100AndConvertNumbers(values),
      ).unwrap();
      router.push(`/admin/events/${event.id}/edit`);
      dispatch(addSuccess("Event successfully created"));
    } catch (e: any) {
      dispatch(addError(e.data.error));
      window.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    if (productCategories.length === 0 || !initialValues) {
      return;
    }
    initialValues.productCategoryId = [productCategories[0].id];
  }, [productCategories, initialValues]);

  if (productCategories.length === 0 || !initialValues)
    return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/events/upcoming"}
          text={"Manage Events"}
        />
        <BreadcrumbsLastItem text={"Create Event"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Create Event"} />
      <EventFormFields
        submitButtonText={"Create Event"}
        initialValues={initialValues}
        onSubmit={createEvent}
      />
    </>
  );
}
