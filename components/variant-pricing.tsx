"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { MoneyAmount, PriceList } from "@medusajs/medusa";
import { useMedusa } from "@hooks/medusa";
import { formatDate } from "@utils/date";
import PriceListFields from "@components/price-list-fields";
import "react-datepicker/dist/react-datepicker.css";
import PriceFields from "@components/price-fields";
import { formatMoneyAmount } from "@utils/price";
import { ProductVariant } from "@models/models";
import _ from "lodash";
import { useErrorHandler } from "@hooks/error-handler";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import { useGetProductQuery, useLazyGetProductQuery } from "@store/apiSlice";
import { isUtcShowtimeInFuture } from "@components/variant-info";

export default function VariantPricing({
  variant,
  onUpdate,
}: {
  onUpdate: () => void;
  variant: ProductVariant;
}) {
  const { medusa } = useMedusa();
  const [priceLists, setPriceLists] = useState<PriceList[]>();
  const [priceList, setPriceList] = useState<Partial<PriceList>>();
  const [moneyAmount, setMoneyAmount] = useState<Partial<MoneyAmount>>();
  const [getProduct] = useLazyGetProductQuery();
  const multiplyBy100 = (amount: number) => amount * 100;
  useEffect(() => {
    const priceLists = _.uniqBy(
      variant?.prices.filter((p) => p.price_list).map((p) => p.price_list),
      (p) => p?.id,
    );
    setPriceLists(priceLists as PriceList[]);
  }, [variant]);

  function refresh() {
    onUpdate();
    setMoneyAmount(undefined);
    setPriceList(undefined);
  }

  const deletePrice = useErrorHandler(
    async (priceListId: string, priceId: string) => {
      await medusa.admin.priceLists.deletePrices(priceListId, {
        price_ids: [priceId],
      });
      refresh();
    },
    { successMessage: "Successfully deleted price" },
  );

  const onMoneyAmountSubmit = useErrorHandler(
    async (values: MoneyAmount) => {
      if (!values.id) {
        await medusa.admin.priceLists.addPrices(
          values.price_list_id as string,
          {
            prices: [
              {
                currency_code: values.currency_code,
                amount: multiplyBy100(Number(values.amount)),
                variant_id: variant.id,
                min_quantity: values.min_quantity
                  ? Number(values.min_quantity)
                  : undefined,
                max_quantity: values.max_quantity
                  ? Number(values.max_quantity)
                  : undefined,
              },
            ],
          },
        );
      } else if (values.price_list_id) {
        const priceList = await medusa.admin.priceLists.retrieve(
          values.price_list_id,
        );
        const price = priceList.price_list.prices.find(
          (p) => values.id === p.id,
        );
        if (price) {
          await medusa.admin.priceLists.update(values.price_list_id, {
            prices: priceList.price_list.prices.map((p) => ({
              id: p.id,
              amount:
                p.id === values.id
                  ? multiplyBy100(Number(values.amount))
                  : p.amount,
              variant_id: variant.id,
              currency_code:
                p.id === values.id ? values.currency_code : p.currency_code,
              min_quantity:
                p.id === values.id
                  ? values.min_quantity
                    ? Number(values.min_quantity)
                    : undefined
                  : (p.min_quantity as number),
              max_quantity:
                p.id === values.id
                  ? values.max_quantity
                    ? Number(values.max_quantity)
                    : undefined
                  : (p.max_quantity as number),
            })),
          });
        }
      }
      refresh();
    },
    { successMessage: "Price info updated" },
  );
  const onPriceListSubmit = useErrorHandler(
    async (
      values: PriceList & { apply_to_all_future_shows: boolean | undefined },
    ) => {
      const apply_to_all_future_shows = values.apply_to_all_future_shows;
      values.apply_to_all_future_shows = undefined;
      let variants;
      if (apply_to_all_future_shows) {
        const product = await getProduct(variant.product_id).unwrap();
        variants = product.variants.filter((v) =>
          isUtcShowtimeInFuture(v.startsAtUtc),
        );
      } else {
        variants = [variant];
      }
      if (!values.id) {
        await medusa.admin.priceLists.create({
          ...values,
          description: values.name as string,
          // @ts-ignore
          type: "sale",
          // @ts-ignore
          status: "active",
          prices: variants.map((v) => ({
            currency_code: values.prices[0].currency_code,
            amount: multiplyBy100(Number(values.prices[0].amount)),
            variant_id: v.id,
            min_quantity: values.prices[0].min_quantity
              ? Number(values.prices[0].min_quantity)
              : undefined,
            max_quantity: values.prices[0].max_quantity
              ? Number(values.prices[0].max_quantity)
              : undefined,
          })),
        });
      } else {
        await medusa.admin.priceLists.update(values.id, {
          name: values.name,
          ends_at: values.ends_at,
          starts_at: values.starts_at,
          description: values.name as string,
        });
      }
      refresh();
    },
    { successMessage: "Price updated" },
  );

  const deletePriceList = useErrorHandler(
    async (priceListId: string) => {
      await medusa.admin.priceLists.delete(priceListId);
      refresh();
    },
    { successMessage: "Successfully deleted price" },
  );

  if (!priceLists || !variant) return <></>;
  return (
    <div>
      <button
        className={"text-xs text-gray-500 mb-1"}
        onClick={() => {
          setPriceList({
            name: "",
          });
        }}
      >
        Add Special Pricing
      </button>
      {priceLists.length !== 0 &&
        priceLists.map((priceList) => (
          <div key={priceList.id} className={"mb-4 flex flex-col"}>
            <div className={"flex gap-x-2"}>
              <div className={"font-bold"}>{priceList.name}</div>
              <div className={"flex justify-end gap-x-2"}>
                <button
                  className={"text-xs text-gray-500"}
                  onClick={() => setPriceList(priceList)}
                >
                  Edit
                </button>
                <ConfirmPromptButton
                  buttonLabel={"Delete"}
                  classNames={"text-xs text-gray-500"}
                  onConfirm={() => deletePriceList(priceList.id)}
                />
              </div>
            </div>
            <div
              className={
                "text-xs flex flex-col md:flex-row gap-x-1 gap-y-1 text-gray-500"
              }
            >
              {priceList.starts_at && (
                <div>
                  From: <span>{formatDate(priceList.starts_at as Date)}</span>
                </div>
              )}
              {priceList.ends_at && (
                <div>
                  To: <span>{formatDate(priceList.ends_at as Date)}</span>
                </div>
              )}
            </div>
            <div className={"flex flex-col gap-y-2 mt-2 text-xs"}>
              {priceList.prices && priceList.prices.length !== 0 ? (
                priceList.prices.map((price) => (
                  <div key={price.id}>
                    <div className={"flex gap-x-2"}>
                      <div className={"flex gap-x-2"}>
                        <div>{formatMoneyAmount(price)}</div>

                        {price.min_quantity && (
                          <div>Min Qty: {price.min_quantity}</div>
                        )}
                        {price.max_quantity && (
                          <div>Max Qty: {price.max_quantity}</div>
                        )}
                      </div>
                      <button
                        className={"text-gray-500 text-xs"}
                        onClick={() => setMoneyAmount(price)}
                      >
                        Edit
                      </button>
                      <ConfirmPromptButton
                        classNames={"text-gray-500 text-xs"}
                        buttonLabel={"Delete"}
                        onConfirm={() => deletePrice(priceList.id, price.id)}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <div className={"grid-cols-4"}>No prices found.</div>
              )}
              <div className={"flex justify-end"}>
                <button
                  onClick={() =>
                    setMoneyAmount({ amount: 0, price_list_id: priceList.id })
                  }
                  className={"text-xs text-gray-500"}
                >
                  Add Price
                </button>
              </div>
            </div>
          </div>
        ))}

      {priceList && (
        <div className={"modal modal-open"}>
          <div className={"modal-box"}>
            <PriceListFields
              onSubmit={onPriceListSubmit}
              submitButtonText={priceList.id ? "Save" : "Create"}
              onClose={() => setPriceList(undefined)}
              initialValues={
                priceList as PriceList & {
                  apply_to_all_future_shows: boolean | undefined;
                }
              }
            />
          </div>
        </div>
      )}

      {moneyAmount && (
        <div className={"modal modal-open"}>
          <div className={"modal-box"}>
            <PriceFields
              onSubmit={onMoneyAmountSubmit}
              submitButtonText={moneyAmount.id ? "Save" : "Create"}
              onClose={() => setMoneyAmount(undefined)}
              initialValues={moneyAmount as MoneyAmount}
            />
          </div>
        </div>
      )}
    </div>
  );
}
