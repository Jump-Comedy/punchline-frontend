"use client";
import Image from "next/image";
import { getVariantDisplayTitle } from "./variant-info";
import { TrashIcon } from "@heroicons/react/solid";
import { formatRegionAmount } from "../utils/price";
import { useSelector } from "react-redux";
import {
  deleteLineItemFromCart,
  selectCartState,
  updateLineItemQuantity,
} from "../store/cart-slice";
import { Cart } from "@medusajs/medusa";
import { useState } from "react";
import { useAppDispatch } from "../store/store";
import { FaCircleNotch } from "react-icons/fa";
import * as React from "react";
import { getSelectedSeats } from "../utils/seating";

type CartItemsProps = {
  deleteLineItem?: () => void;
  updateQuantity?: (result: any) => void;
};
export default function CartItems({
  deleteLineItem,
  updateQuantity,
}: CartItemsProps) {
  const cart = useSelector(selectCartState) as Cart;
  const [quantityMap, setQuantityMap] = useState<Map<string, number>>(
    new Map(),
  );
  const [payWhatYouLikeOriginalAmountMap, setPayWhatYouLikeOriginalAmountMap] =
    useState<Map<string, number>>(new Map());
  const dispatch = useAppDispatch();
  const [deleteItemLoadingIndicator, setDeleteItemLoadingIndicator] =
    useState("");
  const [updateItemLoadingIndicator, setUpdateItemLoadingIndicator] =
    useState("");

  const internalDeleteLineItem = async (lineItemId: string) => {
    setDeleteItemLoadingIndicator(lineItemId);
    await dispatch(deleteLineItemFromCart({ lineItemId, cartId: cart.id }));
    if (deleteLineItem) deleteLineItem();
    setDeleteItemLoadingIndicator("");
  };
  const internalUpdateQuantity = async (lineItemId: string) => {
    setUpdateItemLoadingIndicator(lineItemId);
    if (!quantityMap.has(lineItemId)) {
      setUpdateItemLoadingIndicator("");
      return;
    }
    const quantity = quantityMap.get(lineItemId) as number;
    if (isNaN(quantity)) {
      setUpdateItemLoadingIndicator("");
    }
    const result = await dispatch(
      updateLineItemQuantity({
        lineItemId,
        quantity,
        cartId: cart.id,
        pay_what_you_can_price: payWhatYouLikeOriginalAmountMap.get(lineItemId),
      }),
    );
    if (updateQuantity) updateQuantity(result);
    setUpdateItemLoadingIndicator("");
  };

  return (
    <ul role="list" className="divide-y divide-gray-200">
      {cart.items?.map((item) => (
        <li key={item.id} className="flex py-6 px-4 sm:px-6">
          <div className="flex-shrink-0">
            {item.variant.product.thumbnail && (
              <Image
                alt="Product Image"
                src={
                  item.variant.thumbnail
                    ? item.variant.thumbnail
                    : (item.variant.product.thumbnail as string)
                }
                priority={true}
                width={300}
                height={300}
                className="w-20 rounded-md"
              />
            )}
          </div>

          <div className="ml-6 flex-1 flex flex-col">
            <div className="flex">
              <div className="min-w-0 flex-1">
                <h4 className="text-sm">
                  <a
                    href={`/e/${item.variant.product.handle}`}
                    className="font-medium text-gray-700 hover:text-gray-800"
                  >
                    {item.variant.product.title}
                  </a>
                </h4>
                <p className="mt-1 text-sm text-gray-500">
                  {getVariantDisplayTitle(item.variant, false)}
                </p>
                {getSelectedSeats(cart, item.variant_id as string).length !==
                  0 && (
                  <span className={"text-sm text-gray-500"}>
                    Seats:{" "}
                    {getSelectedSeats(cart, item.variant_id as string).join(
                      ", ",
                    )}
                  </span>
                )}
              </div>

              <div className="ml-4 flex-shrink-0 flow-root">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    internalDeleteLineItem(item.id);
                  }}
                  type="button"
                  className="-m-2.5 bg-white p-2.5 flex items-center justify-center text-gray-400 hover:text-gray-500"
                >
                  <span className="sr-only">Remove</span>
                  {deleteItemLoadingIndicator === item.id ? (
                    <FaCircleNotch className={"fa-spin h-5 w-5"} />
                  ) : (
                    <>
                      {!cart.payment_session && (
                        <TrashIcon className="h-5 w-5" aria-hidden="true" />
                      )}
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex-1 pt-2 flex justify-between items-center">
              <p className="text-sm font-medium text-gray-900">
                {formatRegionAmount(cart.region, item.unit_price)}
              </p>

              <div className="ml-4">
                <label htmlFor="quantity" className="sr-only">
                  Quantity
                </label>
                <div
                  className={
                    "grid grid-cols-1 gap-1 sm:grid-cols-2 items-center"
                  }
                >
                  <input
                    name={"quantity"}
                    disabled={!!cart.payment_session}
                    autoComplete={"off"}
                    onChange={(e) => {
                      setQuantityMap((qm) => {
                        qm.set(item.id, parseInt(e.target.value));
                        return qm;
                      });
                      setPayWhatYouLikeOriginalAmountMap((pm) => {
                        pm.set(
                          item.id,
                          item.metadata
                            ?.pay_what_you_like_original_amount as unknown as number,
                        );
                        return pm;
                      });
                    }}
                    defaultValue={item.quantity}
                    type={"text"}
                    className="input input-bordered rounded-md border w-16 border-gray-300 text-base font-medium text-left"
                  />
                  {updateItemLoadingIndicator === item.id ? (
                    <FaCircleNotch className={"fa-spin h-5 w-5"} />
                  ) : (
                    <a
                      className={"pl-1 text-sm text-gray-700"}
                      href={"#"}
                      onClick={(e) => {
                        e.preventDefault();
                        internalUpdateQuantity(item.id);
                      }}
                    >
                      Update
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
