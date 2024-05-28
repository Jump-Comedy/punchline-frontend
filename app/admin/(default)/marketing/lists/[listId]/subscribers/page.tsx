"use client";
import {
  useLazyGetListSubscribersQuery,
  useLazySearchSubscribersQuery,
} from "@store/apiSlice";
import TableWrapper from "@components/tables/table-wrapper";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import {
  defaultPaginationInput,
  PaginationInput,
  usePagination,
} from "@hooks/pagination";
import { Label, Subscription } from "@models/models";
import ReactPaginate from "react-paginate";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import { MarketingTabs } from "@components/mailing-list-tabs";
import EditSubscriber from "@components/edit-subscriber";
import ViewSubscriptionActivities from "@components/view-subscription-activities";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { PageNameNew } from "@components/page-name-new";
import useLabels from "@hooks/labels";
import Select, { MultiValue } from "react-select";
import {
  useAssignLabelsMutation,
  useRemoveLabelMutation,
  useUnsubscribeSubscriptionsMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { FaX } from "react-icons/fa6";

export default function Page({ params }: any) {
  const [getListSubscribers, status] = useLazyGetListSubscribersQuery();
  const [getSearchSubscribers] = useLazySearchSubscribersQuery();
  const [query, setQuery] = useState("");
  const [subscribers, setSubscribers] = useState<Subscription[]>();
  const [showAssignLabelsModal, setShowAssignLabelsModal] = useState(false);
  const { labels } = useLabels();
  const [subscriptionIds, setSubscriptionIds] = useState<string[]>([]);
  const [labelIds, setLabelIds] = useState<number[]>([]);
  const [paginationInput, setPaginationInput] = useState<PaginationInput>(
    defaultPaginationInput,
  );
  const [assignLabels] = useAssignLabelsMutation();
  const [removeLabel] = useRemoveLabelMutation();
  const [unsubscribeSubscriptions] = useUnsubscribeSubscriptionsMutation();
  const handleUnsubscribe = useErrorHandler(
    async (subscription_ids) => {
      await unsubscribeSubscriptions(subscription_ids).unwrap();
      loadItems(paginationInput);
    },
    { successMessage: "Unsubscribed successfully" },
  );
  const handleRemoveLabel = useErrorHandler(
    async (subscription_id, label_id) => {
      await removeLabel({
        subscription_id,
        label_id,
      }).unwrap();
      loadItems(paginationInput);
    },
    { successMessage: "Labels updated" },
  );
  const handleAssignLabels = useErrorHandler(
    async () => {
      await assignLabels({
        subscription_ids: subscriptionIds,
        label_ids: labelIds,
      }).unwrap();
      setShowAssignLabelsModal(false);
      loadItems(paginationInput);
    },
    { successMessage: "Labels updated" },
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
      <div className={"flex gap-x-2"}>
        <button
          type={"button"}
          disabled={subscriptionIds.length === 0}
          className={`btn btn-secondary btn-xs`}
          onClick={() => setShowAssignLabelsModal(true)}
        >
          Assign Labels
        </button>
        <button
          type={"button"}
          disabled={subscriptionIds.length === 0}
          className={`btn btn-secondary btn-xs`}
          onClick={() => handleUnsubscribe(subscriptionIds)}
        >
          Remove From List
        </button>
      </div>
      {subscribers.length !== 0 ? (
        <>
          <TableWrapper>
            <thead className="bg-gray-50">
              <TableColumn heading={true}>&nbsp;</TableColumn>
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
                  <TableColumn>
                    <input
                      className={"checkbox"}
                      type={"checkbox"}
                      name={"subscription_ids"}
                      value={s.id}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setSubscriptionIds((subscriptionIds) => {
                          let obj = structuredClone(subscriptionIds);
                          if (e.target.checked) {
                            obj.push(s.id);
                          } else {
                            obj = obj.filter((o) => o !== s.id);
                          }
                          return obj;
                        });
                      }}
                    />
                  </TableColumn>
                  <TableColumn>{s.subscriber.name}</TableColumn>
                  <TableColumn>{s.subscriber.email}</TableColumn>
                  <TableColumn>{s.subscriber.city}</TableColumn>
                  <TableColumn>{s.subscriber.province}</TableColumn>
                  <TableColumn>{s.subscriber.country}</TableColumn>
                  <TableColumn>
                    {s.labels.map((l) => (
                      <span
                        key={l.id}
                        onClick={async () => {
                          await handleRemoveLabel(s.id, l.id);
                        }}
                        className={"badge badge-md flex gap-x-1"}
                      >
                        <FaX className={"text-xs"} /> <span>{l.name}</span>
                      </span>
                    ))}
                  </TableColumn>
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
      {showAssignLabelsModal && (
        <dialog className="modal modal-open">
          <div className="modal-box overflow-visible">
            <h3 className="font-bold text-lg">Assign Labels</h3>
            <p className="py-4">
              Pick the labels to assign to subscribers. Existing labels will be
              retained.
            </p>
            <Select
              isMulti
              options={labels}
              getOptionLabel={(l: Label) => l.name}
              getOptionValue={(l: Label) => l.id as unknown as string}
              onChange={(label: MultiValue<Label>) => {
                setLabelIds(label.map((l) => l.id));
              }}
            />
            <div className="modal-action">
              {/* if there is a button in form, it will close the modal */}
              <button
                className="btn"
                onClick={() => setShowAssignLabelsModal(false)}
              >
                Close
              </button>
              <button
                className={"btn btn-primary"}
                onClick={handleAssignLabels}
              >
                Assign Labels
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
