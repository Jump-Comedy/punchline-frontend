import React from "react";
import useAddToCart from "@hooks/add-to-cart";
import { Product } from "@models/models";
import { FaSpinner } from "react-icons/fa";

export default function AddToCartButtons({
  product,
  variant_id,
  quantity,
  navigate_to_cart_after_adding,
}: {
  product: Product;
  variant_id: string;
  quantity: number;
  navigate_to_cart_after_adding: boolean;
}) {
  const {
    addToCart,
    loadingAddToCart,
    showAddToCartMessage,
    setShowAddToCartMessage,
    setAddToCartMessageRead,
  } = useAddToCart(product);
  return (
    <div className={"flex flex-col items-center"}>
      {!loadingAddToCart && (
        <div className={"flex flex-col w-full items-center"}>
          <button
            onClick={() =>
              addToCart(
                "checkout",
                variant_id,
                quantity,
                navigate_to_cart_after_adding,
              )
            }
            disabled={loadingAddToCart}
            className="mb-3 btn btn-primary btn-block"
            type={"button"}
          >
            Add to Cart & Checkout
          </button>
          <button
            onClick={() =>
              addToCart("", variant_id, quantity, navigate_to_cart_after_adding)
            }
            disabled={loadingAddToCart}
            className="mb-3 link"
            type={"button"}
          >
            Add to Cart & Keep Shopping
          </button>
        </div>
      )}
      {loadingAddToCart && (
        <div className={"flex items-center place-content-center"}>
          <FaSpinner className={"fa-spin text-xl"} />
        </div>
      )}
      {showAddToCartMessage && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <div className="flex flex-col items-center text-center">
              <p className="py-4 text-2xl">{product.add_to_cart_message}</p>

              <button
                className={"btn btn-primary"}
                onClick={() => {
                  setAddToCartMessageRead(true);
                  setShowAddToCartMessage(false);
                  addToCart(
                    "checkout",
                    variant_id,
                    quantity,
                    navigate_to_cart_after_adding,

                    {
                      skip_add_to_cart_message_check: true,
                    },
                  );
                }}
              >
                Acknowledge
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
