"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import {
  useLazyGetCustomerCountByProductIdQuery,
  useLazyGetCustomerCountByVariantIdQuery,
  useSendEmailByProductMutation,
  useSendEmailByProductVariantMutation,
} from "@store/apiSlice";
import { Form, Formik } from "formik";
import { SelectInput } from "@components/forms/select-input";
import { ProductVariant } from "@models/models";
import { TextInput } from "@components/forms/text-input";
import { getVariantDisplayTitle } from "@components/variant-info";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import useProduct from "@hooks/product";
import { FaCheckCircle } from "react-icons/fa";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { useErrorHandler } from "@hooks/error-handler";
import useLiveViewUrl from "@hooks/create-liveview-url";

type SendEmailValues = {
  productId: string;
  variantId?: string;
  subject: string;
  body: string;
  replyTo: string;
};
export default function Page({ params }: any) {
  const { product } = useProduct(params.productId);
  const [getEmailCountByVariantId] = useLazyGetCustomerCountByVariantIdQuery();
  const [getEmailCountByProductId] = useLazyGetCustomerCountByProductIdQuery();
  const [sendEmailByProductVariant] = useSendEmailByProductVariantMutation();
  const [sendEmailByProduct] = useSendEmailByProductMutation();
  const [variantId, setVariantId] = useState<string>();
  const [emailCount, setEmailCount] = useState();
  const [emailSent, setEmailSent] = useState(false);
  const { createLiveViewUrl } = useLiveViewUrl();

  const sendEmail = useErrorHandler(async (values: SendEmailValues) => {
    if (variantId) {
      await sendEmailByProductVariant({ ...values, variantId }).unwrap();
    } else {
      await sendEmailByProduct(values).unwrap();
    }
    setEmailSent(true);
  });

  useEffect(() => {
    if (variantId) {
      getEmailCountByVariantId(variantId).then((r) =>
        setEmailCount(r.data.emailCount),
      );
    } else if (product) {
      getEmailCountByProductId(product.id).then((r) =>
        setEmailCount(r.data.emailCount),
      );
    }
  }, [product, variantId]);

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
        <BreadcrumbsLastItem text={`Send Email for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Send Email"}>
        <EventTabs activeId={"email"} product={product} />
      </PageNameNew>

      {!emailSent && (
        <Formik
          initialValues={{
            body: "",
            subject: "",
            replyTo: "",
            productId: product.id,
          }}
          onSubmit={sendEmail}
        >
          {(props) => (
            <Form className={"flex flex-col gap-y-4 max-w-xl"}>
              {product.variants.length > 1 && (
                <SelectInput
                  label="Send Email To"
                  className="select select-bordered"
                  name="variantId"
                  optionDisplayField={(v: ProductVariant) =>
                    getVariantDisplayTitle(v)
                  }
                  onChange={(e: any) => {
                    props.handleChange(e);
                    setVariantId(
                      e.target.value === "all" ? undefined : e.target.value,
                    );
                  }}
                  defaultDisplayValue={"all"}
                  optionValueField="id"
                  defaultDisplay="Everyone who bought a ticket to any show"
                  options={product.variants}
                />
              )}

              <TextInput
                label="Reply To Email"
                name="replyTo"
                type="text"
                className="input input-bordered w-full max-w-xs"
              />

              {emailCount && (
                <div className="badge badge-primary">
                  You are sending an email to {emailCount} recipients
                </div>
              )}

              <TextInput
                label="Subject"
                name="subject"
                type="text"
                className="input input-bordered w-full max-w-xs"
              />

              <TextInput
                label="Content"
                name="body"
                textarea
                className="textarea textarea-bordered h-48"
              />

              <div>
                <button className="btn btn-primary" type="submit">
                  Send Email
                </button>
              </div>
            </Form>
          )}
        </Formik>
      )}
      {emailSent && (
        <div className={"flex flex-col items-center gap-y-4"}>
          <div>Email Sent</div>
          <FaCheckCircle className={"text-green-700 text-7xl"} />
        </div>
      )}
    </>
  );
}
