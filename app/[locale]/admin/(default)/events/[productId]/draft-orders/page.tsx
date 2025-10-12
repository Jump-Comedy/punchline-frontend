"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { isProduct } from "@guards/isProduct";
import {
  useAddToGuestListMutation,
  useGetDraftOrderInvitesQuery,
  useLazyGetProductQuery,
} from "@store/apiSlice";
import { DraftOrderInvite, Product, ProductVariant } from "@models/models";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import AddDraftOrderInvite from "@components/add-draft-order-invite";
import { getVariantShowtimeOnly } from "@components/variant-info";
import { EventTabs } from "@components/event-tabs";
import EmptyListState from "@components/empty-list-state";
import EditDraftOrderInvite from "@components/edit-draft-order-invite";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { useErrorHandler } from "@hooks/error-handler";
import { formatDate, isUtcShowtimeInFuture } from "@jumpcomedy/utils";
import { SelectInput } from "@components/forms/select-input";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import CopyUrl from "@components/copy-url";
import { useDocumentTitle } from "usehooks-ts";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { useCreateTicketInviteMutation } from "@store/adsSlice";
import useLiveViewUrl from "@hooks/create-liveview-url";

export type CreateLinkValues = {
  max_tickets: number;
  variant_ids: string[];
  email?: string;
};

export type UpdateLinkValues = {
  id: string;
  name?: string;
  maxTicketsPerShowPerEmail: number;
  defaultTicketsPerShowPerEmail: number;
  maxTickets: number;
};

export default function Page({ params }: any) {
  useDocumentTitle("Comp Tickets");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAddEmailInviteModal, setShowAddEmailInviteModal] = useState(false);
  const [showAddToGuestListModal, setShowAddToGuestListModal] = useState(false);
  const [draftOrderInvite, setDraftOrderInvite] = useState<DraftOrderInvite>();
  const [submitting, setSubmitting] = useState(false);
  const [createDraftOrderInvite] = useCreateTicketInviteMutation();
  const [addToGuestList] = useAddToGuestListMutation();
  const [getProduct] = useLazyGetProductQuery();
  const { data: invites, refetch } = useGetDraftOrderInvitesQuery(
    params.productId,
  );
  const [product, setProduct] = useState<Product>();
  const [futureVariants, setFutureVariants] = useState<ProductVariant[]>();
  useEffect(() => {
    if (!product) return;
    setFutureVariants(
      product.variants.filter((v) => isUtcShowtimeInFuture(v.startsAtUtc)),
    );
  }, [product]);

  useEffect(() => {
    const load = async () => {
      const product = (await getProduct({ product_id: params.productId })).data;
      if (isProduct(product)) {
        setProduct(product);
      }
    };
    load();
  }, [getProduct, params.productId]);

  const addToGuestListHandler = useErrorHandler(
    async (values: {
      first_name: string;
      last_name: string;
      variant_id: string;
      number_of_tickets: number;
    }) => {
      setSubmitting(true);
      await addToGuestList(values).unwrap();
      setSubmitting(false);
      setShowAddToGuestListModal(false);
    },
    {
      onErrorHandler: () => setSubmitting(false),
      successMessage: "Added to guest list. No emails were sent.",
      showLoader: true,
    },
  );

  const createEmailInviteLink = useErrorHandler(
    async (values: {
      email: string;
      variant_ids: string[];
      max_tickets: number;
    }) => {
      setSubmitting(true);
      await createDraftOrderInvite(values).unwrap();
      setShowAddEmailInviteModal(false);
      setSubmitting(false);
      refetch();
    },
    {
      onErrorHandler: () => setSubmitting(false),
      successMessage: "Email with comp tickets sent successfully.",
      showLoader: true,
    },
  );
  const { createLiveViewUrl } = useLiveViewUrl();

  if (!product || !invites || !createLiveViewUrl) return <div>Loading...</div>;

  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLink
          href={createLiveViewUrl(`/live/admin/products/${product.id}/edit`)}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Comp Tickets for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`Comp Tickets for ${product.title}`}>
        <EventTabs activeId={"draft-orders"} product={product} />
      </PageNameNew>

      <div className={"flex flex-col md:flex-row justify-end gap-2"}>
        <button
          className={"btn btn-xs md:btn-sm btn-link"}
          onClick={() => setShowAddToGuestListModal(true)}
        >
          Add to Guest List
        </button>
        <button
          className={"btn btn-xs md:btn-sm btn-link"}
          onClick={() => setShowAddEmailInviteModal(true)}
        >
          Send Invite via Email
        </button>
        <button
          className={"btn btn-xs md:btn-sm btn-link"}
          onClick={() => setShowAddModal(true)}
        >
          Create Invite Link
        </button>
      </div>

      {invites.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Shows</TableColumn>
              <TableColumn heading={true}>Status</TableColumn>
              <TableColumn heading={true}>Created By</TableColumn>
              <TableColumn heading={true}>Edit</TableColumn>
            </tr>
          </thead>
          <tbody>
            {invites.map((d) => (
              <tr key={d.id}>
                <TableColumn classnames={"max-w-56"}>
                  {d.name && <div className={"font-semibold"}>{d.name}</div>}
                  <button
                    className={"link text-left"}
                    onClick={() => setDraftOrderInvite(d)}
                  >
                    <div>
                      {d.draftOrderInviteVariants
                        .map((v) => getVariantShowtimeOnly(v.variant))
                        .join(", ")}
                    </div>
                  </button>
                  <div className={"text-xs text-gray-500 max-w-"}>
                    {formatDate(d.created_at)}
                  </div>
                </TableColumn>
                <TableColumn>
                  {d.totalRedemptions} of {d.maxTickets} redeemed
                  <div className={"text-xs text-gray-500"}>
                    Max per email: {d.maxTicketsPerShowPerEmail}
                  </div>
                </TableColumn>
                <TableColumn>
                  {d.user ? d.user.email : "Unavailable"}
                </TableColumn>
                <TableColumn>
                  <CopyUrl
                    path={`/live/store/claim-tickets/${encodeURIComponent(d.code)}`}
                  >
                    <div className={"btn-accent btn-xs btn"}>Copy URL</div>
                  </CopyUrl>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={invites} message="No comp invites exist." />
      )}

      {showAddModal && (
        <div
          className={`modal cursor-pointer w-full max-w-full  ${showAddModal ? "modal-open" : ""}`}
        >
          <AddDraftOrderInvite
            onComplete={() => refetch()}
            onClose={() => setShowAddModal(false)}
            product={product}
          />
        </div>
      )}

      {showAddToGuestListModal && (
        <div
          className={`modal cursor-pointer w-full max-w-full  ${showAddToGuestListModal ? "modal-open" : ""}`}
        >
          <div className="modal-box">
            <Formik
              initialValues={{
                first_name: "",
                last_name: "",
                variant_id: futureVariants?.length ? futureVariants[0].id : "",
                number_of_tickets: 2,
              }}
              onSubmit={addToGuestListHandler}
            >
              {(props) => (
                <Form>
                  <div className="flex flex-col gap-x-6 gap-y-4">
                    <div className={"flex flex-col"}>
                      <div
                        className={
                          "block text-sm font-medium leading-6 text-gray-900"
                        }
                      >
                        The name will be added to the guest list. No emails will
                        be sent.
                      </div>
                    </div>
                    <TextInput name={"first_name"} label={"First Name"} />
                    <TextInput name={"last_name"} label={"Last Name"} />
                    <SelectInput
                      label={"Showtime"}
                      options={product.variants.filter((v) =>
                        isUtcShowtimeInFuture(v.startsAtUtc),
                      )}
                      defaultDisplay={"Select Showtime"}
                      defaultDisplayValue=""
                      optionValueField={"id"}
                      optionDisplayField={(v: any) => getVariantShowtimeOnly(v)}
                      name={`variant_id`}
                    />

                    <TextInput
                      label={"Number of Tickets"}
                      name={"number_of_tickets"}
                    />

                    <SubmitCancelActions
                      submitLabel={"Add to Guest List"}
                      onCancel={() => setShowAddToGuestListModal(false)}
                      submitting={submitting}
                    />
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}

      {showAddEmailInviteModal && (
        <div
          className={`modal cursor-pointer w-full max-w-full  ${showAddEmailInviteModal ? "modal-open" : ""}`}
        >
          <div className="modal-box">
            <Formik
              initialValues={{ email: "", variant_ids: [], max_tickets: 2 }}
              onSubmit={createEmailInviteLink}
            >
              {(props) => (
                <Form>
                  <div className="flex flex-col gap-x-6 gap-y-4">
                    <div className={"flex flex-col"}>
                      <div
                        className={
                          "block text-sm font-medium leading-6 text-gray-900"
                        }
                      >
                        Which showtimes should this apply to?
                      </div>
                      <div>
                        {product.variants
                          .filter((v) => isUtcShowtimeInFuture(v.startsAtUtc))
                          .map((v) => (
                            <CheckboxInput
                              value={v.id}
                              label={getVariantShowtimeOnly(v)}
                              key={v.id}
                              name={`variant_ids`}
                            />
                          ))}
                      </div>
                    </div>
                    <TextInput
                      label={"Name (optional)"}
                      placeholder={"So you can recognize this invite later"}
                      name={"name"}
                    />
                    <TextInput
                      label={"Number of Tickets"}
                      name={"max_tickets"}
                    />
                    <TextInput label={"Email"} name={"email"} />

                    <SubmitCancelActions
                      onCancel={() => setShowAddEmailInviteModal(false)}
                      submitting={submitting}
                    />
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}

      {draftOrderInvite && (
        <div className={`modal cursor-pointer w-full max-w-full modal-open`}>
          <EditDraftOrderInvite
            onComplete={() => refetch()}
            onClose={() => setDraftOrderInvite(undefined)}
            draftOrderInvite={draftOrderInvite}
          />
        </div>
      )}
    </div>
  );
}
