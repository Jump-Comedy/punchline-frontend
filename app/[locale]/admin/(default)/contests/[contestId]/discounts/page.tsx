"use client";
import {
  useCreateContestDiscountCodesEmailMutation,
  useDeleteContestDiscountCodeMutation,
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
import useUpdateEmailSetting from "@hooks/update-email-setting";
import PageSectionHeader from "@components/page-section-header";
import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import Link from "next/link";
import ConfirmPromptButton from "@components/confirm-prompt-button";

export default function Page({ params }: any) {
  const { data: contest, refetch } = useGetContestQuery(params.contestId);
  const [createContestDiscountCodesEmail] =
    useCreateContestDiscountCodesEmailMutation();
  const [deleteContestDiscountCode] = useDeleteContestDiscountCodeMutation();

  const { updateEmailSetting } = useUpdateEmailSetting();
  const handleUpdateEmailSetting = async (values: any) => {
    await updateEmailSetting(values);
    refetch();
  };
  const handleDeleteContestCode = useErrorHandler(
    async (id: number) => {
      await deleteContestDiscountCode(id).unwrap();
      refetch();
    },
    { successMessage: "Deleted successfully" },
  );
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
      <PageNameNew title={"Promo Code Giveaways"} />
      <PageSectionHeader title={"Promo Code Rules"}>
        <button
          className={"btn btn-sm btn-primary"}
          onClick={() => setShowAddModal(true)}
        >
          Add Promo Code Giveaway
        </button>
      </PageSectionHeader>
      {contest.discount_codes.length !== 0 ? (
        <>
          <TableWrapper>
            <thead className="bg-gray-50">
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Awarded</TableColumn>
              <TableColumn heading={true}>Customer Message</TableColumn>
              <TableColumn heading={true}>Enabled</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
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
                      <div>When {dc.prize.name} is won</div>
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
                  <TableColumn>
                    <ConfirmPromptButton
                      classNames={"btn btn-xs btn-warning"}
                      buttonLabel={"Delete"}
                      onConfirm={async () => {
                        await handleDeleteContestCode(dc.id);
                      }}
                    />
                  </TableColumn>
                </tr>
              ))}
            </tbody>
          </TableWrapper>
          <PageSectionHeader title={"Winner Email"}></PageSectionHeader>
          {!contest.discount_codes_email ? (
            <div>
              <button
                className={"link"}
                onClick={async () => {
                  await createContestDiscountCodesEmail(contest.id).unwrap();
                  refetch();
                }}
              >
                Create an email
              </button>{" "}
              to send to winners.
            </div>
          ) : (
            <>
              <>
                <GridItem label={"Enable Winner Email"}>
                  <EditableToggleField
                    defaultChecked={contest.discount_codes_email.is_enabled}
                    onValue={true}
                    offValue={false}
                    onSave={async (value) =>
                      await handleUpdateEmailSetting({
                        email_id: contest.discount_codes_email.id,
                        name: "is_enabled",
                        value,
                      })
                    }
                  />
                </GridItem>
                <GridItem label={"Subject"}>
                  <EditableField
                    initialValues={{
                      email_id: contest.discount_codes_email.id,
                      name: "subject",
                      value: contest.discount_codes_email.subject,
                    }}
                    onSave={handleUpdateEmailSetting}
                    display={contest.discount_codes_email.subject}
                  >
                    {(props: any) => (
                      <TextInput label="Subject" name="value" type="text" />
                    )}
                  </EditableField>
                </GridItem>
                <GridItem label={"From Name"}>
                  <EditableField
                    initialValues={{
                      email_id: contest.discount_codes_email.id,
                      name: "from_name",
                      value: contest.discount_codes_email.from_name,
                    }}
                    onSave={handleUpdateEmailSetting}
                    display={contest.discount_codes_email.from_name}
                  >
                    {(props: any) => (
                      <TextInput label="From Name" name="value" type="text" />
                    )}
                  </EditableField>
                </GridItem>
                <GridItem label={"Reply To Email"}>
                  <EditableField
                    initialValues={{
                      email_id: contest.discount_codes_email.id,
                      name: "reply_to_email",
                      value: contest.discount_codes_email.reply_to_email,
                    }}
                    onSave={handleUpdateEmailSetting}
                    display={contest.discount_codes_email.reply_to_email}
                  >
                    {(props: any) => (
                      <TextInput
                        label="Reply To Email"
                        name="value"
                        type="text"
                      />
                    )}
                  </EditableField>
                </GridItem>
                <GridItem label={"Email Content"}>
                  <Link
                    className={"link"}
                    href={`/admin/contests/${contest.id}/discount-codes-email/email-builder`}
                  >
                    Edit Email Content
                  </Link>
                </GridItem>
              </>
            </>
          )}
        </>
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
