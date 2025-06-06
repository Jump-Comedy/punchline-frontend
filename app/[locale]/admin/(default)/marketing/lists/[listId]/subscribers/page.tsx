"use client";
import TableWrapper from "@components/tables/table-wrapper";
import * as React from "react";
import { useState } from "react";
import { Label } from "@models/models";
import TableColumn from "@components/tables/table-column";
import EmptyListState from "@components/empty-list-state";
import EditSubscriber from "@components/edit-subscriber";
import ViewSubscriptionActivities from "@components/view-subscription-activities";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { PageNameNew } from "@components/page-name-new";
import useLabels from "@hooks/labels";
import Select, { MultiValue } from "react-select";
import {
  useAssignLabelsMutation,
  useGetSubscribersQuery,
  useRemoveLabelMutation,
  useUnsubscribeSubscriptionsMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { FaX } from "react-icons/fa6";
import usePaginationContext from "@hooks/pagination-params";
import PaginationControls from "@components/pagination-controls";
import { formatDate } from "@jumpcomedy/utils";
import useLiveViewUrl from "@hooks/create-liveview-url";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const [search_params, setSearchParams] = useState({
    query: "",
    mailing_list_id: params.listId,
  });
  const [showAssignLabelsModal, setShowAssignLabelsModal] = useState(false);
  const { labels } = useLabels();
  const [subscriptionIds, setSubscriptionIds] = useState<string[]>([]);
  const [labelIds, setLabelIds] = useState<number[]>([]);
  const pagination = usePaginationContext({ order_by: "updated_at" });
  const { data: results, refetch } = useGetSubscribersQuery({
    ...search_params,
    ...pagination.pagination_params,
  });
  const [assignLabels] = useAssignLabelsMutation();
  const [removeLabel] = useRemoveLabelMutation();
  const [unsubscribeSubscriptions] = useUnsubscribeSubscriptionsMutation();
  const { createLiveViewUrl } = useLiveViewUrl();

  const handleUnsubscribe = useErrorHandler(
    async (subscription_ids) => {
      await unsubscribeSubscriptions(subscription_ids).unwrap();
      refetch();
    },
    { successMessage: "Unsubscribed successfully" },
  );
  const handleRemoveLabel = useErrorHandler(
    async (subscription_id, label_id) => {
      await removeLabel({
        subscription_id,
        label_id,
      }).unwrap();
      refetch();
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
      refetch();
    },
    { successMessage: "Labels updated" },
  );

  if (!results || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/admin/mailing-lists")}
          text={"Mailing Lists"}
        />
        <BreadcrumbsLink
          href={createLiveViewUrl(
            `/live/admin/mailing-lists/${params.listId}`,
          )}
          text={"View Mailing List"}
        />
        <BreadcrumbsLastItem text={"Subscriber List"} />
      </BreadcrumbsWrapper>{" "}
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
                    placeholder={"Search subscribers"}
                    onChange={(e: any) => {
                      props.handleChange(e);
                      setSearchParams((search_params) => ({
                        ...search_params,
                        query: e.target.value,
                      }));
                      pagination.first();
                    }}
                    name={"query"}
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
      {results.data.length !== 0 ? (
        <>
          <TableWrapper>
            <thead className="bg-gray-50">
              <TableColumn heading={true}>&nbsp;</TableColumn>
              <TableColumn heading={true}>Email</TableColumn>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Location</TableColumn>
              <TableColumn heading={true}>Labels</TableColumn>
              <TableColumn heading={true}>Edit</TableColumn>
              <TableColumn heading={true}>Activities</TableColumn>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {results.data.map((s) => (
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
                  <TableColumn>
                    {s.subscriber.email}
                    <div className={"text-gray-500 text-xs"}>
                      {formatDate(s.created_at, {
                        hide_day: true,
                        hide_year_if_current: true,
                      })}
                    </div>
                  </TableColumn>
                  <TableColumn>{s.subscriber.name}</TableColumn>
                  <TableColumn>
                    {s.subscriber.city}
                    {s.subscriber.province && (
                      <div className={"text-gray-500 text-xs"}>
                        {s.subscriber.province} {s.subscriber.country}
                      </div>
                    )}
                  </TableColumn>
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
                      onUpdate={() => refetch()}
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
          list={results.data}
          message={"There are no subscribers in this list."}
        />
      )}
      <PaginationControls pagination={pagination} metadata={results.metadata} />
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
