"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { MoneyAmount, PriceList } from "@medusajs/medusa";
import { useMedusa } from "@hooks/medusa";
import { formatDate } from "../../../../../../../utils/date";
import PriceListFields from "../../../../../../../components/price-list-fields";
import { PageName } from "@components/page-name";
import "react-datepicker/dist/react-datepicker.css";
import PriceFields from "@components/price-fields";
import { formatMoneyAmount } from "../../../../../../../utils/price";
import { getVariantShowtimeOnly } from "@components/variant-info";
import { Product, ProductVariant } from "@models/models";
import _ from "lodash";
import { useLazyGetProductQuery } from "@store/apiSlice";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const [getProduct] = useLazyGetProductQuery();
  const [product, setProduct] = useState<Product>();
  const { medusa } = useMedusa();
  const [priceLists, setPriceLists] = useState<PriceList[]>();
  const [priceList, setPriceList] = useState<Partial<PriceList>>();
  const [moneyAmount, setMoneyAmount] = useState<Partial<MoneyAmount>>();
  const [variant, setVariant] = useState<ProductVariant>();
  const [render, setRender] = useState(0);
  const multiplyBy100 = (amount: number) => amount * 100;
  useEffect(() => {
    if (!product) return;
    const variant = product?.variants.find((v) => v.id === params.variantId);
    setVariant(variant);
    const priceLists = _.uniqBy(
      variant?.prices.filter((p) => p.price_list).map((p) => p.price_list),
      (p) => p?.id,
    );
    setPriceLists(priceLists as PriceList[]);
  }, [product, params.variantId]);

  useEffect(() => {
    getProduct(params.productId).then((p) => setProduct(p.data));
  }, [render, getProduct, params.productId]);

  function refresh() {
    setRender((r) => r + 1);
    setMoneyAmount(undefined);
    setPriceList(undefined);
  }

  async function deletePrice(priceListId: string, priceId: string) {
    await medusa.admin.priceLists.deletePrices(priceListId, {
      price_ids: [priceId],
    });
    refresh();
  }

  async function onMoneyAmountSubmit(values: MoneyAmount) {
    if (!values.id) {
      await medusa.admin.priceLists.addPrices(values.price_list_id as string, {
        prices: [
          {
            currency_code: values.currency_code,
            amount: multiplyBy100(Number(values.amount)),
            variant_id: params.variantId,
            min_quantity: values.min_quantity
              ? Number(values.min_quantity)
              : undefined,
            max_quantity: values.max_quantity
              ? Number(values.max_quantity)
              : undefined,
          },
        ],
      });
    } else if (values.price_list_id) {
      const priceList = await medusa.admin.priceLists.retrieve(
        values.price_list_id,
      );
      const price = priceList.price_list.prices.find((p) => values.id);
      if (price) {
        price.amount = Number(values.amount);
        price.currency_code = values.currency_code;
        await medusa.admin.priceLists.update(values.price_list_id, {
          prices: priceList.price_list.prices.map((p) => ({
            id: p.id,
            amount: multiplyBy100(p.amount),
            variant_id: params.variantId,
            currency_code: p.currency_code,
            min_quantity: p.min_quantity ? p.min_quantity : undefined,
            max_quantity: p.max_quantity ? p.max_quantity : undefined,
          })),
        });
      }
    }
    refresh();
  }
  async function onPriceListSubmit(values: PriceList) {
    if (!values.id) {
      await medusa.admin.priceLists.create({
        ...values,
        description: values.name as string,
        // @ts-ignore
        type: "sale",
        // @ts-ignore
        status: "active",
        prices: [
          {
            currency_code: values.prices[0].currency_code,
            amount: multiplyBy100(Number(values.prices[0].amount)),
            variant_id: params.variantId,
            min_quantity: values.prices[0].min_quantity
              ? Number(values.prices[0].min_quantity)
              : undefined,
            max_quantity: values.prices[0].max_quantity
              ? Number(values.prices[0].max_quantity)
              : undefined,
          },
        ],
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
  }

  async function deletePriceList(priceListId: string) {
    await medusa.admin.priceLists.delete(priceListId);
    refresh();
  }

  if (!priceLists || !product || !variant) return <></>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={`Edit ${product.title}`}
        />
        <BreadcrumbsLastItem text={"Manage Prices"} />
      </BreadcrumbsWrapper>
      <PageName
        title={`Price Lists: ${product.title} / ${getVariantShowtimeOnly(variant)}`}
      />
      <div className={"flex justify-end max-w-lg mb-4"}>
        <button
          className={"btn btn-xs btn-primary"}
          onClick={() => {
            setPriceList({
              name: "",
            });
          }}
        >
          Add Price List
        </button>
      </div>
      {priceLists.length !== 0 ? (
        priceLists.map((priceList) => (
          <div
            key={priceList.id}
            className={
              "mb-4 p-4 flex flex-col gap-y-2 max-w-lg bg-gray-100 rounded"
            }
          >
            <div className={"flex gap-x-2 justify-between"}>
              <div className={"text-xl font-bold"}>{priceList.name}</div>
              <div className={"flex justify-end"}>
                <button
                  className={"btn btn-xs btn-ghost"}
                  onClick={() => setPriceList(priceList)}
                >
                  Edit
                </button>
                <button
                  className={"btn btn-xs bg-error"}
                  onClick={() => deletePriceList(priceList.id)}
                >
                  Delete
                </button>
              </div>
            </div>
            <div>
              {priceList.starts_at && (
                <>
                  From{" "}
                  <span className={"font-semibold"}>
                    {formatDate(priceList.starts_at as Date)}
                  </span>
                  <br />
                </>
              )}
              {priceList.ends_at && (
                <>
                  To{" "}
                  <span className={"font-semibold"}>
                    {formatDate(priceList.ends_at as Date)}
                  </span>
                </>
              )}
            </div>
            <div className={"flex flex-col gap-y-2"}>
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
                        className={"btn btn-xs btn-ghost"}
                        onClick={() => setMoneyAmount(price)}
                      >
                        Edit
                      </button>
                      <button
                        className={"btn btn-xs btn-error"}
                        onClick={() => deletePrice(priceList.id, price.id)}
                      >
                        Delete
                      </button>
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
                  className={"btn btn-xs btn-primary"}
                >
                  Add Price
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className={"grid-cols-5"}>No price lists exist.</div>
      )}

      {priceList && (
        <div className={"modal modal-open"}>
          <div className={"modal-box h-fit overflow-visible"}>
            <PriceListFields
              onSubmit={onPriceListSubmit}
              submitButtonText={priceList.id ? "Save" : "Create"}
              onClose={() => setPriceList(undefined)}
              initialValues={priceList as PriceList}
            />
          </div>
        </div>
      )}

      {moneyAmount && (
        <div className={"modal modal-open"}>
          <div className={"modal-box h-fit overflow-visible"}>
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
