"use client";
import TableWrapper from "@components/tables/table-wrapper";
import { useReferralLinks } from "@hooks/referral-links";
import TableColumn from "@components/tables/table-column";
import React, { useState } from "react";
import { formatDate } from "@jumpcomedy/utils";
import { PageNameNew } from "@components/page-name-new";
import { Form, Formik, FormikProps } from "formik";
import { useErrorHandler } from "@hooks/error-handler";
import { TextInput } from "@components/forms/text-input";
import {
  CreateReferralLinkRequest,
  UpdateReferralLinkRequest,
  useCreateReferralLinkMutation,
  useDeleteReferralLinkMutation,
  useUpdateReferralLinkMutation,
} from "@store/adsSlice";
import { useAccount } from "@hooks/account";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import { EventListFilterTypes, Product, ReferralLink } from "@models/models";
import CopyUrl from "@components/copy-url";
import Select from "react-select";
import ReferralLinkOrderSummary from "@components/referral-link-order-summary";
import EmptyListState from "@components/empty-list-state";
import { ReferralTabs } from "@components/referral-tabs";
import useAdminEvents from "@hooks/admin-events";

const ReferralLinkFields = ({ props }: { props: FormikProps<any> }) => {
  return (
    <>
      <TextInput
        placeholder={"For your reference; nobody sees this"}
        name={"name"}
        label={"Name"}
      />
      <TextInput
        placeholder={"This becomes part of the referral link URL"}
        name={"code"}
        label={"Code (letters and numbers only, no spaces)"}
      />
    </>
  );
};
export default function Page() {
  const { referralLinks, refetch } = useReferralLinks();
  const { account } = useAccount();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCopyEventLinkModal, setShowCopyEventLinkModal] =
    useState<ReferralLink>();
  const [orderDetailsReferralLinkModal, setOrderDetailsReferralLinkModal] =
    useState<ReferralLink>();
  const [createReferralLink] = useCreateReferralLinkMutation();
  const [deleteReferralLink] = useDeleteReferralLinkMutation();
  const [updateReferralLink] = useUpdateReferralLinkMutation();
  const [referralLink, setReferralLink] = useState<ReferralLink>();
  const { events: products } = useAdminEvents(
    { filter_type: EventListFilterTypes.SHOW_UPCOMING },
    {
      paginate: false,
    },
  );
  const [product, setProduct] = useState<Product>();

  const handleCreateReferralLink = useErrorHandler(
    async (values: CreateReferralLinkRequest) => {
      await createReferralLink(values).unwrap();
      refetch();
      setShowAddModal(false);
    },
    { successMessage: "Link created" },
  );

  const handleUpdateReferralLink = useErrorHandler(
    async (values: UpdateReferralLinkRequest) => {
      await updateReferralLink(values).unwrap();
      refetch();
      setReferralLink(undefined);
    },
    { successMessage: "Link updated" },
  );

  const handleDeleteReferralLink = useErrorHandler(
    async (id: number) => {
      await deleteReferralLink(id).unwrap();
      refetch();
    },
    { successMessage: "Link deleted" },
  );
  if (!account || !referralLinks) return <div>Loading...</div>;
  return (
    <div>
      <PageNameNew title={"Referral Links"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-sm md:btn-md btn-primary"}
        >
          Create Link
        </button>
      </PageNameNew>
      <ReferralTabs activeId={"referral-links"} />
      <p>
        Referral links can be shared with people to see how well your event is
        being promoted. When anyone completes an order using a referral link,
        you can see it under the report for that link.
      </p>
      {referralLinks.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Referral Code</TableColumn>
              <TableColumn heading={true}>Copy URLs</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {referralLinks.map((r) => (
              <tr key={r.id}>
                <TableColumn>
                  <div className={"flex flex-col items-start"}>
                    <button
                      className={"link"}
                      onClick={() => setReferralLink(r)}
                    >
                      {r.name}
                    </button>
                    <div className={"text-xs text-gray-500"}>
                      {formatDate(r.inserted_at)}
                    </div>
                  </div>
                </TableColumn>
                <TableColumn>
                  <div className={"flex flex-col"}>
                    <div>{r.code}</div>
                    <div className={"text-xs"}>
                      {r.orders.length == 0 ? (
                        "0 Orders"
                      ) : (
                        <button
                          className={"link"}
                          onClick={() => setOrderDetailsReferralLinkModal(r)}
                        >
                          {r.orders.length}{" "}
                          {r.orders.length === 1 ? "Order" : "Orders"}
                        </button>
                      )}
                    </div>
                  </div>
                </TableColumn>
                <TableColumn>
                  <div className={"flex gap-x-2"}>
                    <div>
                      <CopyUrl path={`/?ref=${r.code}`}>
                        <div className={"btn btn-xs"}>Site Link</div>
                      </CopyUrl>
                    </div>
                    <button
                      onClick={() => setShowCopyEventLinkModal(r)}
                      className={"btn btn-xs"}
                    >
                      Event Link
                    </button>
                  </div>
                </TableColumn>
                <TableColumn>
                  {r.orders.length === 0 ? (
                    <ConfirmPromptButton
                      onConfirm={() => handleDeleteReferralLink(r.id)}
                      buttonLabel={"Delete"}
                      classNames={"btn btn-xs btn-warning"}
                    />
                  ) : (
                    <button className={"btn btn-xs btn-disabled"}>
                      Delete
                    </button>
                  )}
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState
          list={referralLinks}
          message={"No referral links exists."}
        />
      )}

      {showAddModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Create Link</h3>
            <p className="py-4">Fill out the following fields:</p>

            <Formik
              onSubmit={handleCreateReferralLink}
              initialValues={{
                name: "",
                code: "",
                account_id: account.id,
              }}
            >
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <ReferralLinkFields props={props} />
                  <div className="modal-action">
                    {/* if there is a button in form, it will close the modal */}
                    <button
                      className="btn"
                      onClick={() => setShowAddModal(false)}
                    >
                      Close
                    </button>
                    <button className={"btn btn-primary"}>Create</button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}

      {showCopyEventLinkModal && (
        <dialog className="modal modal-open">
          <div className="modal-box w-full h-full overflow-visible">
            <h3 className="font-bold text-lg mb-4">Copy Link to Event</h3>
            <div className={"flex flex-col"}>
              <p className={"mb-4"}>Select an Event</p>
              <Select
                options={products}
                getOptionLabel={(p) => p.title}
                onChange={(p: any) => {
                  setProduct(p);
                }}
              />
              <div className="modal-action">
                <button
                  className="btn"
                  onClick={() => setShowCopyEventLinkModal(undefined)}
                >
                  Close
                </button>
              </div>
            </div>
            <div className={"flex justify-center"}>
              {product && (
                <CopyUrl
                  onCopy={() => {
                    setShowCopyEventLinkModal(undefined);
                    setProduct(undefined);
                  }}
                  path={`/e/${product.handle}/?ref=${showCopyEventLinkModal.code}`}
                >
                  <div className={"btn"}>Copy URL</div>
                </CopyUrl>
              )}
            </div>
          </div>
        </dialog>
      )}
      {referralLink && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Update Link</h3>
            <p className="py-4">Fill out the following fields:</p>

            <Formik
              onSubmit={handleUpdateReferralLink}
              initialValues={{
                id: referralLink.id,
                name: referralLink.name,
                code: referralLink.code,
                account_id: account.id,
              }}
            >
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <ReferralLinkFields props={props} />
                  <div className="modal-action">
                    {/* if there is a button in form, it will close the modal */}
                    <button
                      className="btn"
                      onClick={() => setReferralLink(undefined)}
                    >
                      Close
                    </button>
                    <button className={"btn btn-primary"}>Save</button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}
      {orderDetailsReferralLinkModal && (
        <ReferralLinkOrderSummary
          referralLink={orderDetailsReferralLinkModal}
          onClose={() => setOrderDetailsReferralLinkModal(undefined)}
        />
      )}
    </div>
  );
}
