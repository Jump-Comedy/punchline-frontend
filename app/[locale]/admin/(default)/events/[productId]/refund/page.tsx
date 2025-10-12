"use client";
import { useCreateMassRefundForProductVariantMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { useRouter } from "next/navigation";
import * as React from "react";
import { Form, Formik } from "formik";
import { getVariantDisplayTitle } from "@components/variant-info";
import { SelectInput } from "@components/forms/select-input";
import { PageNameNew } from "@components/page-name-new";
import { EventTabs } from "@components/event-tabs";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useProduct from "@hooks/product";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const { product } = useProduct(params.productId);
  const [createMassRefundForProductVariant] =
    useCreateMassRefundForProductVariantMutation();
  const { createLiveViewUrl } = useLiveViewUrl();
  const router = useRouter();
  const handler = useErrorHandler(
    async (values) => {
      const batchJob = await createMassRefundForProductVariant(values).unwrap();
      router.push(`/admin/events/${product?.id}/refund/${batchJob.id}`);
    },
    { successMessage: "Mass refund initiated" },
  );
  if (!product || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLink
          href={createLiveViewUrl(`/live/admin/products/${product.id}/edit`)}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Mass Refund for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`Mass Refund for ${product.title}`}>
        <EventTabs activeId={"mass-refund"} product={product} />
      </PageNameNew>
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
