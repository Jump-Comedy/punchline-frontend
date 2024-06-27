"use client";
import TableWrapper from "@components/tables/table-wrapper";
import { useReferralLinks } from "@hooks/referral-links";
import TableColumn from "@components/tables/table-column";
import React, { useEffect, useState } from "react";
import { formatDate } from "@utils/date";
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
import useProductsToManage from "@hooks/products-to-manage";
import Select from "react-select";
import {
  CurrencyResults,
  useLazyGetReferralLinkOrdersQuery,
} from "@store/apiSlice";
import { formatAmount } from "@utils/price";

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
        label={"Code (letters and numbers only"}
      />
    </>
  );
};
export default function Page() {
  const { referralLinks, refetch } = useReferralLinks();
  const account = useAccount();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCopyEventLinkModal, setShowCopyEventLinkModal] =
    useState<ReferralLink>();
  const [orderDetailsReferralLinkModal, setOrderDetailsReferralLinkModal] =
    useState<ReferralLink>();
  const [createReferralLink] = useCreateReferralLinkMutation();
  const [deleteReferralLink] = useDeleteReferralLinkMutation();
  const [updateReferralLink] = useUpdateReferralLinkMutation();
  const [getReferralLinkOrders] = useLazyGetReferralLinkOrdersQuery();
  const [currencyResults, setCurrencyResults] = useState<CurrencyResults>();
  const [referralLink, setReferralLink] = useState<ReferralLink>();
  const products = useProductsToManage(EventListFilterTypes.SHOW_UPCOMING);
  const [product, setProduct] = useState<Product>();

  useEffect(() => {
    if (!orderDetailsReferralLinkModal) return;
    getReferralLinkOrders(orderDetailsReferralLinkModal.id).then((r) =>
      setCurrencyResults(r.data),
    );
  }, [orderDetailsReferralLinkModal]);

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
      <p>
        Referral links can be shared with people to see how well your event is
        being promoted. When anyone completes an order using a referral link,
        you can see it under the report for that link.
      </p>
      <TableWrapper>
        <thead className="bg-gray-50">
          <tr>
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>URL</TableColumn>
            <TableColumn heading={true}>Created At</TableColumn>
            <TableColumn heading={true}># Orders</TableColumn>
            <TableColumn heading={true}>Copy Site URL</TableColumn>
            <TableColumn heading={true}>Copy Event URL</TableColumn>
            <TableColumn heading={true}>Delete</TableColumn>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {referralLinks.map((r) => (
            <tr key={r.id}>
              <TableColumn>
                <button className={"link"} onClick={() => setReferralLink(r)}>
                  {r.name}
                </button>
              </TableColumn>
              <TableColumn>{r.code}</TableColumn>
              <TableColumn>{formatDate(r.inserted_at)}</TableColumn>
              <TableColumn>
                {r.orders.length == 0 ? (
                  0
                ) : (
                  <button
                    className={"link"}
                    onClick={() => setOrderDetailsReferralLinkModal(r)}
                  >
                    {r.orders.length}
                  </button>
                )}
              </TableColumn>
              <TableColumn>
                <CopyUrl path={`/?ref=${r.code}`}>
                  <div className={"btn btn-sm"}>Copy Site URL</div>
                </CopyUrl>
              </TableColumn>
              <TableColumn>
                <button
                  onClick={() => setShowCopyEventLinkModal(r)}
                  className={"btn btn-sm"}
                >
                  Copy Event URL
                </button>
              </TableColumn>
              <TableColumn>
                <ConfirmPromptButton
                  onConfirm={() => handleDeleteReferralLink(r.id)}
                  buttonLabel={"Delete"}
                  classNames={"btn btn-sm btn-warning"}
                />
              </TableColumn>
            </tr>
          ))}
        </tbody>
      </TableWrapper>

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
      {currencyResults && orderDetailsReferralLinkModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Order Details</h3>
            <p className="py-4">
              Order details for {orderDetailsReferralLinkModal.name}
            </p>
            <table className={"table table-xs"}>
              {currencyResults.currencies.map((c) => (
                <React.Fragment key={c.currency}>
                  <thead>
                    <tr>
                      <td colSpan={2}>{c.currency.toUpperCase()} Orders</td>
                    </tr>
                    <tr>
                      <th>Order ID</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.orders.map((o) => (
                      <tr key={o.id}>
                        <td>{o.display_id}</td>
                        <td>{formatAmount(c.currency, o.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th>Total</th>
                      <th>{formatAmount(c.currency, c.total)}</th>
                    </tr>
                  </tfoot>
                </React.Fragment>
              ))}
            </table>

            <div className="modal-action">
              {/* if there is a button in form, it will close the modal */}
              <button
                className="btn"
                onClick={() => setOrderDetailsReferralLinkModal(undefined)}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
