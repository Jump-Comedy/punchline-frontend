"use client";
import { PageName } from "@components/page-name";
import * as React from "react";
import GiftCardFormFields, {
  GiftCardValues,
} from "@components/gift-card-form-fields";
import { useUpdateGiftCardMutation } from "@store/apiSlice";
import { validateImage } from "@utils/validate-image";
import { useMedusa } from "@hooks/medusa";
import { useAppDispatch } from "@store/store";
import useProduct from "@hooks/product";
import { useErrorHandler } from "@hooks/error-handler";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";

export default function Page({ params }: any) {
  const product = useProduct(params.productId);
  const [updateGiftCard] = useUpdateGiftCardMutation();
  const { medusa } = useMedusa();
  const dispatch = useAppDispatch();
  const updateHandler = useErrorHandler(
    async (values: GiftCardValues) => {
      if (!(await validateImage(dispatch, medusa, values))) return;
      if (values.isPass) {
        values.denominations[0].value = values.price as number;
      }
      const newValues = structuredClone(values);
      newValues.denominations = newValues.denominations.map((d) => ({
        ...d,
        value: d.value * 100,
      }));
      await updateGiftCard(newValues).unwrap();
    },
    { successMessage: "Gift card updated", successDisplay: "alert" },
  );

  if (!product) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/gift-cards"}
          text={"Manage Gift Cards"}
        />
        <BreadcrumbsLastItem text={`Edit ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageName title={"Update Gift Card"} />
      <GiftCardFormFields
        submitButtonText={"Update Gift Card"}
        onSubmit={updateHandler}
        initialValues={{
          pass_usage_limit: product.pass_usage_limit,
          rank: product.rank,
          inventory_quantity:
            product.variants[0].inventory_quantity +
            product.variants[0].ticketsSoldCount,
          ticketsSoldCount: product.variants[0].ticketsSoldCount,
          manage_inventory: product.variants[0].manage_inventory,
          reservation_option_on_checkout:
            product.reservation_option_on_checkout,
          isPass: product.isPass,
          price: product.variants[0].prices[0].amount / 100,
          passStartsAt: product.passStartsAt
            ? new Date(product.passStartsAt)
            : undefined,
          passEndsAt: product.passEndsAt
            ? new Date(product.passEndsAt)
            : undefined,
          id: product.id,
          status: product.status,
          title: product.title,
          handle: product.handle as string,
          description: product.description as string,
          thumbnail: product.thumbnail as string,
          productCategoryIds: product.giftCardProductCategoryRestrictions.map(
            (p) => p.productCategory.id,
          ),
          denominations: product.variants.map((v) => ({
            id: v.id,
            value: v.prices[0].amount / 100,
          })),
        }}
      />
    </>
  );
}
