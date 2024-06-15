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
import { DraftOrderInvite, Product } from "@models/models";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { ToastContainer } from "react-toastify";
import AddDraftOrderInvite from "@components/add-draft-order-invite";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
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
import { formatDate } from "@utils/date";
import { SelectInput } from "@components/forms/select-input";

export type CreateLinkValues = {
  maxTicketsPerShowPerEmail: number;
  defaultTicketsPerShowPerEmail: number;
  maxTickets: number;
  variantIds: string[];
};

export type UpdateLinkValues = {
  id: string;
  maxTicketsPerShowPerEmail: number;
  defaultTicketsPerShowPerEmail: number;
  maxTickets: number;
};

export default function Page({ params }: any) {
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
      name: string;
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
      <ToastContainer />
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
              <TableColumn heading={true}>URL</TableColumn>
              <TableColumn heading={true}>Max/Show/Email</TableColumn>
              <TableColumn heading={true}>Max Tickets</TableColumn>
              <TableColumn heading={true}>Redemptions</TableColumn>
              <TableColumn heading={true}>Created At</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {invites.map((d) => (
              <tr key={d.id}>
                <TableColumn>
                  <button
                    className={"link-primary"}
                    onClick={() => setDraftOrderInvite(d)}
                  >
                    {d.draftOrderInviteVariants.map((v) =>
                      getVariantShowtimeOnly(v.variant),
                    )}
                  </button>
                </TableColumn>

                <TableColumn>
                  <div className={"w-64"}>
                    <Formik
                      initialValues={{
                        url: `${window.location.protocol}//${window.location.hostname}/store/claim-tickets/${encodeURIComponent(d.code)}`,
                      }}
                      onSubmit={() => {}}
                    >
                      <Form>
                        <TextInput
                          name={"url"}
                          onClick={(e: any) => e.target.select()}
                        />
                      </Form>
                    </Formik>
                  </div>
                </TableColumn>
                <TableColumn>{d.maxTicketsPerShowPerEmail}</TableColumn>
                <TableColumn>{d.maxTickets}</TableColumn>
                <TableColumn>{d.totalRedemptions}</TableColumn>
                <TableColumn>{formatDate(d.created_at)}</TableColumn>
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
                name: "",
                variant_id: product.variants[0].id,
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
                    <TextInput
                      placeholder={"Name of guest"}
                      name={"name"}
                      label={"Name"}
                    />
                    <SelectInput
                      label={"Showtime"}
                      options={product.variants}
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
                        {product.variants.map((v) => (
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
