"use client";
import {
  useCreateMassRefundForProductVariantMutation,
  useGetProductQuery,
} from "../../../../../../store/apiSlice";
import { useToastErrorHandler } from "../../../../../../hooks/toast-error-handler";
import { useRouter } from "next/navigation";
import { ToastContainer } from "react-toastify";
import Link from "next/link";
import * as React from "react";
import { Form, Formik } from "formik";
import { getVariantDisplayTitle } from "../../../../../../components/variant-info";
import { SelectInput } from "../../../../../../components/forms/select-input";
import { PageNameNew } from "../../../../../../components/page-name-new";
import { EventTabs } from "../../../../../../components/event-tabs";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const { data: product } = useGetProductQuery(params.productId);
  const [createMassRefundForProductVariant] =
    useCreateMassRefundForProductVariantMutation();
  const router = useRouter();
  const handler = useToastErrorHandler(async (values) => {
    const batchJob = await createMassRefundForProductVariant(values).unwrap();
    router.push(`/admin/events/${product?.id}/refund/${batchJob.id}`);
  }, "Mass refund initiated");
  if (!product) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Mass Refund for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`Mass Refund for ${product.title}`}>
        <EventTabs activeId={"mass-refund"} product={product} />
      </PageNameNew>
      <ToastContainer />
      <p className={"mb-4"}>
        You are about to refund all orders for this event. This cannot be
        undone. If you are sure, click the button below.
      </p>

      <Formik
        initialValues={{
          variantId: product.variants[0].id,
          refundServiceFee: false,
        }}
        onSubmit={handler}
      >
        <Form>
          <div className={"flex flex-col gap-y-4 max-w-md"}>
            <SelectInput
              label="Select a Show"
              name="variantId"
              optionDisplayField={(v: any) => getVariantDisplayTitle(v, false)}
              optionValueField="id"
              defaultDisplay="Select a Show"
              options={product.variants}
            />
            <SelectInput
              label={"Refund Service Fee"}
              optionDisplayField={"name"}
              optionValueField={"id"}
              name={`refundServiceFee`}
              options={[
                { id: true, name: "Yes" },
                { id: false, name: "No" },
              ]}
            />
            <button className={"btn btn-primary"}>Create Mass Refund</button>
          </div>
        </Form>
      </Formik>
    </>
  );
}
