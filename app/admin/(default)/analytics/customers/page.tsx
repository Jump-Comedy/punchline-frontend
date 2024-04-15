"use client";
import {
  useLazyGetCustomersQuery,
  useResetCustomerStripeMutation,
} from "../../../../../store/apiSlice";
import {
  PaginationInput,
  usePagination,
} from "../../../../../hooks/pagination";
import { useState } from "react";
import { Customer } from "@medusajs/medusa";
import ReactPaginate from "react-paginate";
import { useRouter } from "next/navigation";
import Head from "next/head";
import { useAppDispatch } from "../../../../../store/store";
import { addSuccess } from "../../../../../store/messages-slice";
import { ROLE_ADMIN, useAdminUser } from "../../../../../hooks/admin-user";
import { OrderTabs } from "../../../../../components/order-tabs";
import CustomerBasicInfo from "../../../../../components/customer-basic-info";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import TableLink from "../../../../../components/tables/table-link";
import TableActionHeader from "../../../../../components/tables/table-action-header";

export default function Page() {
  const [getCustomers] = useLazyGetCustomersQuery();
  const [customers, setCustomers] = useState<Customer[]>();
  const [resetCustomerStripe] = useResetCustomerStripeMutation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { hasRole } = useAdminUser();

  const loadItems = async (input: PaginationInput) => {
    const data = (await getCustomers(input)).data;
    setCustomers(data?.items);
    initialize(data?.count as number);
  };

  const resetCustomerStripeHandler = async (customerId: string) => {
    await resetCustomerStripe({ customerId });
    dispatch(addSuccess("Stripe account reset"));
  };

  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
  });

  return (
    <>
      <Head>
        <title>Customers</title>
      </Head>
      <TableActionHeader
        title={"Customers"}
        description={"Customers who purchased a ticket to events you manage."}
      />

      <OrderTabs activeId={"customers"} />
      {pageCount && customers && customers.length !== 0 ? (
        <div>
          <TableWrapper>
            <thead className="bg-gray-50">
              <tr>
                <TableColumn heading={true}>Customer</TableColumn>
                {hasRole(ROLE_ADMIN) && (
                  <TableColumn heading={true}>Reset Stripe</TableColumn>
                )}
                <TableColumn heading={true}># of Orders</TableColumn>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {customers.map((item: any) => (
                <tr key={item.id}>
                  <TableColumn>
                    <CustomerBasicInfo customer={item} />
                  </TableColumn>
                  {hasRole(ROLE_ADMIN) && (
                    <TableColumn>
                      <TableLink
                        href={"#"}
                        onClick={(e: any) => {
                          e.preventDefault();
                          resetCustomerStripeHandler(item.id);
                        }}
                      >
                        Reset
                      </TableLink>
                    </TableColumn>
                  )}
                  <TableColumn>
                    <TableLink
                      href={`/admin/analytics/customers/orders/${item.id}`}
                    >
                      {item.orders.length}
                    </TableLink>
                  </TableColumn>
                </tr>
              ))}
            </tbody>
          </TableWrapper>
          <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
          />
        </div>
      ) : (
        <div className={"mt-2"}>No customers found.</div>
      )}
    </>
  );
}
