import { Discount } from "@medusajs/medusa";
import { useDeleteDiscountMutation } from "../store/apiSlice";
import * as React from "react";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "../utils/toast-options";
import TableActionHeader from "./tables/table-action-header";
import { AddDiscount } from "./add-discount";
import { EditDiscount } from "./edit-discount";
import TableWrapper from "./tables/table-wrapper";
import TableColumn from "./tables/table-column";
import { formatDate } from "../utils/date";
import TableLink from "./tables/table-link";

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
      toast.success(`Promo code deleted`, toastOptions);
      onChange();
    } catch (e: any) {
      toast.warning(`Problem deleting promo code`, toastOptions);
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
      <ToastContainer />
      <TableActionHeader
        linkText={"Create Promo Code"}
        title={"Promo Codes"}
        onClick={(e: any) => setShowAddModal(true)}
        description={""}
      />

      {showAddModal && (
        <div
          className={`modal cursor-pointer w-full max-w-full  ${showAddModal ? "modal-open" : ""}`}
        >
          <AddDiscount
            onClose={addModalClose}
            productId={productId}
            onComplete={() => onChange()}
          />
        </div>
      )}
      {showEditModal && discountIdBeingEdited && (
        <div
          className={`modal cursor-pointer w-full max-w-full  ${showEditModal ? "modal-open" : ""}`}
        >
          <EditDiscount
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
              <TableColumn heading={true}>Type</TableColumn>
              <TableColumn heading={true}>Allocation</TableColumn>
              <TableColumn heading={true}>Usage Limit</TableColumn>
              <TableColumn heading={true}>Usage Count</TableColumn>
              <TableColumn heading={true}>Date Created</TableColumn>
              {productId && <TableColumn heading={true}>Emails</TableColumn>}
              <TableColumn heading={true}>Edit</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {discounts.map((d) => (
              <tr key={d.id}>
                <TableColumn>
                  <span className={"badge"}>{d.code}</span>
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
                </TableColumn>
                <TableColumn>{d.rule.type}</TableColumn>
                <TableColumn>{d.rule.allocation}</TableColumn>
                <TableColumn>{d.usage_limit}</TableColumn>
                <TableColumn>{d.usage_count}</TableColumn>
                <TableColumn>
                  {formatDate(d.created_at as unknown as string)}
                </TableColumn>
                {productId && (
                  <TableColumn>
                    <TableLink
                      href={`/admin/events/${productId}/discounts/${d.id}/actions`}
                    >
                      Emails
                    </TableLink>
                  </TableColumn>
                )}
                <TableColumn>
                  <TableLink
                    href={"#"}
                    onClick={(e: any) => {
                      e.preventDefault();
                      editDiscountHandler(d.id);
                    }}
                  >
                    Edit
                  </TableLink>
                </TableColumn>
                <TableColumn>
                  <TableLink
                    href={"#"}
                    onClick={(e: any) => {
                      e.preventDefault();
                      deleteDiscountHandler(d.id);
                    }}
                  >
                    Delete
                  </TableLink>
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
