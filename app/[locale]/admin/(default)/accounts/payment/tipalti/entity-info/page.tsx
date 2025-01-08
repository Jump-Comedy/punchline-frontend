"use client";
import { PageNameNew } from "@components/page-name-new";
import { useErrorHandler } from "@hooks/error-handler";
import { useUpdatePaymentDestinationMutation } from "@store/adsSlice";
import { useState } from "react";
import Link from "next/link";
import { FaCheck, FaX } from "react-icons/fa6";
import usePaymentDestinations from "@hooks/payment-destinations";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import { useAccount } from "@hooks/account";
import CreatePaymentDestination from "./create-payment-destination";
import EmptyListState from "@components/empty-list-state";

export default function Page() {
  const { account, refetch: refetchAccount } = useAccount();
  const { payment_destinations, refetch } = usePaymentDestinations();
  const [updatePaymentDestination] = useUpdatePaymentDestinationMutation();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleSetDefaultPaymentDestination = useErrorHandler(
    async (payment_destination_id: string) => {
      if (!account) return;
      await updatePaymentDestination({
        account_id: account.id,
        payment_destination_id: payment_destination_id,
      }).unwrap();
      refetch();
      refetchAccount();
    },
    { successMessage: "Payment destination set as default" },
  );

  if (!account || !payment_destinations) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Payout Destinations"}>
        <button
          className="btn btn-primary btn-sm md:btn-md"
          onClick={() => setIsCreateModalOpen(true)}
        >
          Create Payout Destination
        </button>
      </PageNameNew>
      {payment_destinations.length > 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Payment Method</TableColumn>
              <TableColumn heading={true}>Email</TableColumn>
              <TableColumn heading={true}>Status</TableColumn>
              <TableColumn heading={true}>Actions</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {payment_destinations.map((payment_destination) => (
              <tr key={payment_destination.id}>
                <TableColumn>
                  {payment_destination.description_info.name}
                  <div>
                    {account.payment_destination?.id ===
                      payment_destination.id && (
                      <div className="text-xs badge badge-primary">DEFAULT</div>
                    )}
                  </div>
                </TableColumn>
                <TableColumn>
                  {payment_destination.description_info.payment_method}
                </TableColumn>
                <TableColumn>
                  {payment_destination.description_info.email}
                </TableColumn>
                <TableColumn>
                  {payment_destination.enabled ? (
                    <FaCheck className={"text-green-600"} />
                  ) : (
                    <FaX className={"text-red-600"} />
                  )}
                </TableColumn>
                <TableColumn>
                  <div className={"flex gap-2"}>
                    <Link
                      href={`/admin/accounts/payment/tipalti/payment-info?payment_destination_id=${payment_destination.id}`}
                      className={"btn bn-secondary btn-xs"}
                    >
                      Edit
                    </Link>
                    <Link
                      href={`/admin/accounts/payment/tipalti/payment-history?payment_destination_id=${payment_destination.id}`}
                      className={"btn bn-secondary btn-xs"}
                    >
                      Payment History
                    </Link>
                    {account.payment_destination?.id !==
                      payment_destination.id && (
                      <button
                        onClick={async () =>
                          await handleSetDefaultPaymentDestination(
                            payment_destination.id,
                          )
                        }
                        className={"btn bn-secondary btn-xs"}
                      >
                        Set as Default
                      </button>
                    )}
                  </div>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState
          list={payment_destinations}
          message={"No payment destinations found."}
        />
      )}

      {isCreateModalOpen && (
        <CreatePaymentDestination onClose={() => setIsCreateModalOpen(false)} />
      )}
    </>
  );
}
