"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { isProduct } from "@guards/isProduct";
import {
  useAddToGuestListMutation,
  useCreateDraftOrderInviteWithEmailMutation,
  useGetDraftOrderInvitesQuery,
  useLazyGetProductQuery,
} from "@store/apiSlice";
import { DraftOrderInvite, Product, ProductVariant } from "@models/models";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import AddDraftOrderInvite from "@components/add-draft-order-invite";
import {
  getVariantShowtimeOnly,
  isUtcShowtimeInFuture,
} from "@components/variant-info";
import { EventTabs } from "@components/event-tabs";
import EmptyListState from "@components/empty-list-state";
import EditDraftOrderInvite from "@components/edit-draft-order-invite";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { useErrorHandler } from "@hooks/error-handler";
import { formatDate } from "@utils/date";
import { SelectInput } from "@components/forms/select-input";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import CopyUrl from "@components/copy-url";
import { useDocumentTitle } from "usehooks-ts";

export type CreateLinkValues = {
  maxTicketsPerShowPerEmail: number;
  defaultTicketsPerShowPerEmail: number;
  maxTickets: number;
  variantIds: string[];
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
  const [createDraftOrderInviteWithEmail] =
    useCreateDraftOrderInviteWithEmailMutation();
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
      const product = (await getProduct(params.productId)).data;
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
      await addToGuestList(values).unwrap();
      setShowAddToGuestListModal(false);
    },
    {
      successMessage: "Added to guest list. No emails were sent.",
      showLoader: true,
    },
  );

  const createEmailInviteLink = useErrorHandler(
    async (values: {
      email: string;
      variants: string[];
      numberOfTickets: number;
    }) => {
      await createDraftOrderInviteWithEmail(values).unwrap();
      setShowAddEmailInviteModal(false);
      refetch();
    },
    {
      successMessage: "Email with comp tickets sent successfully.",
      showLoader: true,
    },
  );

  if (!product || !invites) return <div>Loading...</div>;

  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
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
                  <CopyUrl
                    path={`/store/claim-tickets/${encodeURIComponent(d.code)}`}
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

                    <div className="modal-action">
                      <button
                        className={"btn btn-sm btn-ghost"}
                        onClick={() => setShowAddToGuestListModal(false)}
                      >
                        Cancel
                      </button>
                      <button
                        className={"btn btn-primary btn-sm"}
                        type={"submit"}
                      >
                        Add to Guest List
                      </button>
                    </div>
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
              initialValues={{ email: "", variants: [], numberOfTickets: 2 }}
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
                              name={`variantIds`}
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
                      name={"numberOfTickets"}
                    />
                    <TextInput label={"Email"} name={"email"} />

                    <div className="modal-action">
                      <button
                        className={"btn btn-sm btn-ghost"}
                        onClick={() => setShowAddEmailInviteModal(false)}
                      >
                        Cancel
                      </button>
                      <button
                        className={"btn btn-primary btn-sm"}
                        type={"submit"}
                      >
                        Send Email
                      </button>
                    </div>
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
