"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { isProduct } from "@guards/isProduct";
import {
  useGetDraftOrderInvitesQuery,
  useLazyGetProductQuery,
} from "@store/apiSlice";
import { DraftOrderInvite, Product } from "@models/models";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { ToastContainer } from "react-toastify";
import TableActionHeader from "@components/tables/table-action-header";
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
  const [draftOrderInvite, setDraftOrderInvite] = useState<DraftOrderInvite>();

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

      <TableActionHeader
        title={"Invites"}
        description={"List of invites created for this event."}
        onClick={(e: any) => setShowAddModal(true)}
        linkText={"Add Invite"}
      />

      {invites.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Shows</TableColumn>
              <TableColumn heading={true}>URL</TableColumn>
              <TableColumn heading={true}>Max/Show/Email</TableColumn>
              <TableColumn heading={true}>Max Tickets</TableColumn>
              <TableColumn heading={true}>Default Tickets</TableColumn>
              <TableColumn heading={true}>Redemptions</TableColumn>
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
                <TableColumn>{d.defaultTicketsPerShowPerEmail}</TableColumn>
                <TableColumn>{d.totalRedemptions}</TableColumn>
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
