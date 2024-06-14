"use client";
import { PageName } from "@components/page-name";
import * as React from "react";
import GiftCardFormFields, {
  GiftCardValues,
} from "@components/gift-card-form-fields";
import { useAddGiftCardMutation } from "@store/apiSlice";
import { ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page() {
  const [addGiftCard] = useAddGiftCardMutation();
  const router = useRouter();

  const createHandler = useErrorHandler(
    async (values: GiftCardValues) => {
      if (values.isPass) {
        values.denominations = [
          {
            value: values.price as number,
          },
        ];
      }
      const newValues = structuredClone(values);
      newValues.denominations = newValues.denominations.map((d) => ({
        ...d,
        value: d.value * 100,
      }));
      const product = await addGiftCard(newValues).unwrap();
      router.push(`/admin/gift-cards/${product.id}/edit`);
    },
    { successMessage: "Gift card added" },
  );

  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/gift-cards"}
          text={"Manage Gift Cards"}
        />
        <BreadcrumbsLastItem text={`Create Gift Card`} />
      </BreadcrumbsWrapper>
      <PageName title={"Create Gift Card"} />
      <ToastContainer />
      <GiftCardFormFields
        submitButtonText={"Create Gift Card"}
        onSubmit={createHandler}
        initialValues={{
          reservation_option_on_checkout: false,
          isPass: false,
          status: "draft",
          title: "",
          description: "",
          thumbnail: "https://i.imgur.com/lfMwt5s.png",
          denominations: [{ value: 50 }],
        }}
      />
    </>
  );
}
