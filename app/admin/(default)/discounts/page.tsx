"use client";
import * as React from "react";
import { PageNameNew } from "../../../../components/page-name-new";
import useAccountDiscounts from "../../../../hooks/account-discounts";
import Discounts from "../../../../components/discounts";
import { EventListFilterTypes } from "../../../../models/models";
import { Form, Formik } from "formik";
import { SelectInput } from "../../../../components/forms/select-input";
import { useRouter } from "next/navigation";
import useAdminEvents from "@hooks/admin-events";

export default function Page() {
  const { discounts, refetch } = useAccountDiscounts();
  const { events: products } = useAdminEvents(
    { filter_type: EventListFilterTypes.SHOW_UPCOMING },
    {
      paginate: false,
    },
  );
  const router = useRouter();

  if (!discounts || !products) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Account Promo Codes"} />
      <p className={"mb-2"}>
        This page shows account level discounts.{" "}
        {products.length !== 0 && (
          <>
            To manage discounts for an upcoming event, select it from the list
            below:
          </>
        )}
      </p>
      {products.length !== 0 && (
        <Formik initialValues={{}} onSubmit={() => undefined}>
          <Form className={"mb-2"}>
            <SelectInput
              onChange={(e: any) => {
                if (e.target.value !== "") {
                  router.push(`/admin/events/${e.target.value}/discounts`);
                }
              }}
              defaultDisplay={"Select an Event"}
              options={products}
              optionDisplayField={"title"}
              optionValueField={"id"}
              name={"productId"}
            />
          </Form>
        </Formik>
      )}
      <Discounts onChange={() => refetch()} discounts={discounts} />
    </>
  );
}
