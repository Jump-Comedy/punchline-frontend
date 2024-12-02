"use client";
import {
  useGetContestQuery,
  useUpdateContestDiscountCodeSettingMutation,
} from "@store/adsSlice";
import * as React from "react";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import { formatDate } from "@jumpcomedy/utils";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { ContestTabs } from "@components/contest-tabs";
import EmptyListState from "@components/empty-list-state";
import { PageNameNew } from "@components/page-name-new";
import { useState } from "react";
import ContestDiscountCodeForm from "@components/contest-discount-code-form";
import EditableToggleField from "@components/forms/editable-toggle-field";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page({ params }: any) {
  const { data: contest, refetch } = useGetContestQuery(params.contestId);
  const [updateContestDiscountCodeSetting] =
    useUpdateContestDiscountCodeSettingMutation();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDiscountCode, setEditingDiscountCode] = useState<number>();
  const updateSetting = useErrorHandler(
    async (values: { name: string; value: any; id: number }) => {
      await updateContestDiscountCodeSetting({
        name: values.name,
        value: values.value,
        contest_discount_code_id: values.id,
      }).unwrap();
      refetch();
    },
    { successMessage: "Saved successfully" },
  );
  if (!contest) return <div>Loading...</div>;

  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/contests"} text={"Manage Contests"} />
        <BreadcrumbsLastItem text={"Edit Contest"} />
      </BreadcrumbsWrapper>
      <ContestTabs activeId={"discounts"} contestId={params.contestId} />
      <PageNameNew title={"Promo Code Giveaways"}>
        <button
          className={"btn btn-sm md:btn-md btn-primary"}
          onClick={() => setShowAddModal(true)}
        >
          Add Promo Code Giveaway
        </button>
      </PageNameNew>
      {contest.discount_codes.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Awarded</TableColumn>
            <TableColumn heading={true}>Customer Message</TableColumn>
            <TableColumn heading={true}>Enabled</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {contest.discount_codes.map((dc) => (
              <tr key={dc.id}>
                <TableColumn>
                  <button
                    className={"link"}
                    onClick={() => setEditingDiscountCode(dc.id)}
                  >
                    {dc.name}
                  </button>
                  <div className={"text-gray-500 text-xs"}>
                    {formatDate(dc.inserted_at, { hide_day: true })}
                  </div>
                </TableColumn>
                <TableColumn>
                  {dc.reason === "any-prize" && (
                    <div>When any prize is won</div>
                  )}
                  {dc.reason === "specific-prize" && dc.prize !== null && (
                    <div>When ${dc.prize.name} is won</div>
                  )}
                  {dc.reason === "marketing-opt-in" && (
                    <div>When user opts in to marketing</div>
                  )}{" "}
                  {dc.quantity} codes valued at{" "}
                  {dc.discount_type === "percentage"
                    ? `${dc.discount_value} %`
                    : `$${dc.discount_value / 100}`}{" "}
                  are sent to customer
                </TableColumn>
                <TableColumn>{dc.description}</TableColumn>
                <TableColumn>
                  <EditableToggleField
                    defaultChecked={dc.is_enabled}
                    onValue={true}
                    offValue={false}
                    onSave={(value) =>
                      updateSetting({
                        name: "is_enabled",
                        value,
                        id: dc.id,
                      })
                    }
                  />
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState
          list={contest.discount_codes}
          message={"No promo codes configured to be given away"}
        />
      )}

      {showAddModal && (
        <ContestDiscountCodeForm
          onSuccess={() => {
            setShowAddModal(false);
            refetch();
          }}
          onClose={() => setShowAddModal(false)}
          contest_id={contest.id}
        />
      )}
      {editingDiscountCode && (
        <ContestDiscountCodeForm
          onSuccess={() => {
            setEditingDiscountCode(undefined);
            refetch();
          }}
          onClose={() => setEditingDiscountCode(undefined)}
          contest_id={contest.id}
          contest_discount_code_id={editingDiscountCode}
        />
      )}
    </>
  );
}
