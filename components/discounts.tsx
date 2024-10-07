import { Discount } from "@medusajs/medusa";
import { useDeleteDiscountMutation } from "../store/apiSlice";
import * as React from "react";
import { useState } from "react";
import { AddDiscount } from "./add-discount";
import { EditDiscount } from "./edit-discount";
import TableWrapper from "./tables/table-wrapper";
import TableColumn from "./tables/table-column";
import { formatDate } from "@jumpcomedy/utils";
import toast from "react-hot-toast";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import Link from "next/link";

export default function Discounts({
  discounts,
  productId,
  onChange,
}: {
  discounts: Discount[];
  productId?: string;
  onChange: () => void;
}) {
  const [deleteDiscount] = useDeleteDiscountMutation();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [discountIdBeingEdited, setDiscountIdBeingEdited] = useState("");

  const deleteDiscountHandler = async (discountId: string) => {
    try {
      await deleteDiscount(discountId).unwrap();
      toast.success(`Promo code deleted`);
      onChange();
    } catch (e: any) {
      toast.error(`Problem deleting promo code`);
    }
  };

  const editDiscountHandler = (discountId: string) => {
    setDiscountIdBeingEdited(discountId);
    setShowEditModal(true);
  };

  const addModalClose = () => {
    setShowAddModal(false);
  };

  const editModalClose = () => {
    setShowEditModal(false);
  };

  return (
    <>
      <div className={"flex justify-end"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-primary btn-sm md:btn-md"}
        >
          Create Promo Code
        </button>
      </div>

      {showAddModal && (
        <div className={`modal ${showAddModal ? "modal-open" : ""}`}>
          <AddDiscount
            onClose={addModalClose}
            productId={productId}
            onComplete={() => onChange()}
          />
        </div>
      )}
      {showEditModal && discountIdBeingEdited && (
        <div className={`modal ${showEditModal ? "modal-open" : ""}`}>
          <EditDiscount
            productId={productId}
            onClose={editModalClose}
            discountId={discountIdBeingEdited}
            onComplete={() => onChange()}
          />
        </div>
      )}

      {discounts.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Code</TableColumn>
              <TableColumn heading={true}>All Events</TableColumn>
              <TableColumn heading={true}>Value</TableColumn>
              <TableColumn heading={true}>Usage</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {discounts.map((d) => (
              <tr key={d.id}>
                <TableColumn>
                  <div className={"flex flex-col"}>
                    <div>
                      <button
                        className={"link"}
                        onClick={(e: any) => {
                          e.preventDefault();
                          editDiscountHandler(d.id);
                        }}
                      >
                        {d.code}
                      </button>
                    </div>
                    <div className={"text-xs text-gray-500"}>
                      {formatDate(d.created_at as unknown as string)}
                    </div>
                  </div>
                </TableColumn>
                <TableColumn>
                  {d.rule.conditions.some(
                    (c) =>
                      c.product_collections &&
                      c.product_collections.length !== 0,
                  )
                    ? "Yes"
                    : "No"}
                </TableColumn>

                <TableColumn>
                  {d.rule.type === "fixed" ? d.rule.value / 100 : d.rule.value}
                  {d.rule.type === "percentage" ? "%" : ""}
                  {d.rule.allocation === "item" ? " per item" : " per order"}
                </TableColumn>
                <TableColumn>
                  {productId ? (
                    <div>
                      <Link
                        className={"link"}
                        href={`/admin/events/${productId}/discounts/${d.id}/orders`}
                      >
                        {d.usage_count} of{" "}
                        {d.usage_limit ? d.usage_limit : "Unlimited"}
                      </Link>
                    </div>
                  ) : (
                    <div>
                      {d.usage_count} of{" "}
                      {d.usage_limit ? d.usage_limit : "Unlimited"}
                    </div>
                  )}
                </TableColumn>
                <TableColumn>
                  <ConfirmPromptButton
                    onConfirm={() => {
                      deleteDiscountHandler(d.id);
                    }}
                    buttonLabel={"Delete"}
                    classNames={"btn btn-xs btn-warning"}
                  />
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <p className={"p-6"}>No promo codes exists.</p>
      )}
    </>
  );
}
