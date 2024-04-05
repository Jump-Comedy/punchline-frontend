"use client";
import React, { useEffect, useState } from "react";
import Head from "next/head";
import {
  useJoinTicketGroupMutation,
  useLazyGetTicketGroupQuery,
} from "../../../../store/apiSlice";
import { isTicketGroup } from "../../../../guards/isTicketGroup";
import { TextInput } from "../../../../components/forms/text-input";
import { Form, Formik } from "formik";
import Image from "next/image";
import { getVariantDisplayTitle } from "../../../../components/variant-info";
import { Ticket, TicketGroup } from "../../../../models/models";
import { addError, clearMessages } from "../../../../store/messages-slice";
import { useAppDispatch } from "../../../../store/store";
import { scrollToTop } from "../../../../utils/scroll-to-top";
import CustomerBasicInfo from "../../../../components/customer-basic-info";
import { PageNameNew } from "../../../../components/page-name-new";

export type JoinTicketGroupValues = {
  email: string;
  displayOrderId: string;
  ticketGroupId: string;
};

const orderEmails = (tickets: Ticket[]) => {
  const customers = tickets.map((t) => t.order.customer);
  const map = new Map(customers.map((pos) => [pos.id, pos]));
  const uniques = [...map.values()];
  return uniques.map((u) => (
    <CustomerBasicInfo key={u.id} avoidEmail={true} customer={u} />
  ));
};
export default function Page({ params }: any) {
  const [ticketGroup, setTicketGroup] = useState<TicketGroup>();
  const [getTicketGroup] = useLazyGetTicketGroupQuery();
  const [joinTicketGroup] = useJoinTicketGroupMutation();
  const [joinedSuccessfully, setJoinedSuccessfully] = useState(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!params.ticketGroupId) return;
    const load = async () => {
      const data = await getTicketGroup(params.ticketGroupId).unwrap();
      if (isTicketGroup(data)) {
        setTicketGroup(data);
      }
    };
    load();
  }, [params.ticketGroupId, getTicketGroup]);

  if (!ticketGroup) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Join Group"} />
      <div className={"flex w-full gap-4 mb-4"}>
        <div className="avatar">
          <div className="w-24 rounded-xl">
            <Image
              alt={ticketGroup.tickets[0].productVariant.product.title}
              src={
                ticketGroup.tickets[0].productVariant.product
                  .thumbnail as string
              }
              width={200}
              height={200}
            />
          </div>
        </div>
        <div>
          <div className={"text-2xl"}>
            {ticketGroup.tickets[0].productVariant.product.title}
          </div>
          <div className={"text-gray-500"}>
            {getVariantDisplayTitle(
              ticketGroup.tickets[0].productVariant,
              false,
            )}
          </div>
        </div>
      </div>
      {!joinedSuccessfully && (
        <div>
          <p className={"mb-2"}>
            <span className={"font-bold"}>
              {orderEmails(ticketGroup.tickets)}
            </span>{" "}
            has invited you to sit together with{" "}
            {ticketGroup.tickets.length == 1 ? (
              <>them</>
            ) : (
              <>their party of {ticketGroup.tickets.length}</>
            )}
            .
          </p>
          <p className={"mb-2"}>
            Enter your order information below to join them - this information
            can be found in the order confirmation email you received.
          </p>
          <Formik
            initialValues={{
              ticketGroupId: params.ticketGroupId,
              email: "",
              displayOrderId: "",
            }}
            onSubmit={async (values: JoinTicketGroupValues) => {
              try {
                await dispatch(clearMessages());
                values.ticketGroupId = ticketGroup.id;
                await joinTicketGroup(values).unwrap();
                setJoinedSuccessfully(true);
              } catch (e: any) {
                scrollToTop();
                dispatch(addError(e.data.error));
              }
            }}
          >
            {(props) => (
              <Form>
                <div className="mb-3">
                  <div className="form-control w-full max-w-md">
                    <TextInput
                      label={`Email`}
                      name={`email`}
                      type="text"
                      className="input input-bordered w-full max-w-md"
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <div className="form-control w-full max-w-md">
                    <TextInput
                      label={`Order ID`}
                      name={`displayOrderId`}
                      type="text"
                      className="input input-bordered w-full max-w-md"
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <button
                    type={"submit"}
                    className="w-full md:w-24 btn btn-primary"
                  >
                    Submit
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      )}
      {joinedSuccessfully && <div>You have successfully joined the party!</div>}
    </>
  );
}
