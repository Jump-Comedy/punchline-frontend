"use client";
import {
  useLazyGetListSubscribersQuery,
  useLazySearchSubscribersQuery,
} from "../../../../../../../store/apiSlice";
import TableActionHeader from "../../../../../../../components/tables/table-action-header";
import TableWrapper from "../../../../../../../components/tables/table-wrapper";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import {
  defaultPaginationInput,
  PaginationInput,
  usePagination,
} from "../../../../../../../hooks/pagination";
import { Subscription } from "../../../../../../../models/models";
import ReactPaginate from "react-paginate";
import TableColumn from "../../../../../../../components/tables/table-column";
import EmptyListState from "../../../../../../../components/empty-list-state";
import { MarketingTabs } from "../../../../../../../components/mailing-list-tabs";
import EditSubscriber from "../../../../../../../components/edit-subscriber";
import ViewSubscriptionActivities from "../../../../../../../components/view-subscription-activities";
import { Form, Formik } from "formik";
import { TextInput } from "../../../../../../../components/forms/text-input";
import { PageNameNew } from "../../../../../../../components/page-name-new";

export default function Page({ params }: any) {
  const [getListSubscribers, status] = useLazyGetListSubscribersQuery();
  const [getSearchSubscribers] = useLazySearchSubscribersQuery();
  const [query, setQuery] = useState("");
  const [subscribers, setSubscribers] = useState<Subscription[]>();
  const [paginationInput, setPaginationInput] = useState<PaginationInput>(
    defaultPaginationInput,
  );
  const loadItems = useCallback(
    async (input: PaginationInput) => {
      setPaginationInput(input);
      let result;
      if (query && query.trim().length > 4) {
        result = await getSearchSubscribers({
          ...input,
          listId: params.listId as string,
          q: query,
        });
      } else {
        result = await getListSubscribers({
          ...input,
          listId: params.listId as string,
        });
      }
      setSubscribers(result.data?.items);
      initialize(result.data?.count as number);
    },
    [getListSubscribers, params.listId, query],
  );

  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
    dependencies: [params.listId, query],
  });

  useEffect(() => {
    loadItems(paginationInput);
  }, [loadItems]);

  if (status.isLoading || !subscribers) return <div>Loading...</div>;
  return (
    <>
      <MarketingTabs activeId={"lists"} />
      <PageNameNew title={"Subscribers in a List"}>
        <Formik
          initialValues={{ q: "" }}
          onSubmit={({ q }: { q: string }) => {}}
        >
          {(props) => (
            <Form>
              <div className={"flex"}>
                <div>
                  <TextInput
                    placeholder={"Enter at least 5 characters"}
                    onChange={(e: any) => {
                      props.handleChange(e);
                      setQuery(e.target.value);
                    }}
                    name={"q"}
                  />
                </div>
                <div></div>
              </div>
            </Form>
          )}
        </Formik>
      </PageNameNew>
      <TableActionHeader
        title={"Subscribers"}
        description={"Subscribers in a list"}
      />
      {subscribers.length !== 0 ? (
        <>
          <TableWrapper>
            <thead className="bg-gray-50">
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Email</TableColumn>
              <TableColumn heading={true}>City</TableColumn>
              <TableColumn heading={true}>Province</TableColumn>
              <TableColumn heading={true}>Country</TableColumn>
              <TableColumn heading={true}>Labels</TableColumn>
              <TableColumn heading={true}>Edit</TableColumn>
              <TableColumn heading={true}>Activities</TableColumn>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {subscribers.map((s) => (
                <tr key={s.id}>
                  <TableColumn>{s.subscriber.name}</TableColumn>
                  <TableColumn>{s.subscriber.email}</TableColumn>
                  <TableColumn>{s.subscriber.city}</TableColumn>
                  <TableColumn>{s.subscriber.province}</TableColumn>
                  <TableColumn>{s.subscriber.country}</TableColumn>
                  <TableColumn>{s.subscriber.country}</TableColumn>
                  <TableColumn>
                    <EditSubscriber
                      key={s.subscriber.id}
                      subscriptionId={s.id}
                      onUpdate={() => loadItems(paginationInput)}
                      subscriberId={s.subscriber.id}
                    />
                  </TableColumn>
                  <TableColumn>
                    <ViewSubscriptionActivities
                      subscriberId={s.subscriber.id}
                    />
                  </TableColumn>
                </tr>
              ))}
            </tbody>
          </TableWrapper>
        </>
      ) : (
        <EmptyListState
          list={subscribers}
          message={"There are no subscribers in this list."}
        />
      )}

      <ReactPaginate
        onPageChange={handlePageChange}
        pageRangeDisplayed={5}
        pageCount={pageCount}
      />
    </>
  );
}
