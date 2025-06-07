"use client";
import * as React from "react";
import { PageNameNew } from "@components/page-name-new";
import useMailingList from "@hooks/mailing-lists";
import { useErrorHandler } from "@hooks/error-handler";
import { useCreateMailingListWelcomeEmailMutation, useGetMailingListQuery } from "@store/adsSlice";
import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import useUpdateEmailSetting from "@hooks/update-email-setting";
import Link from "next/link";
import SendTestEmail from "@components/send-test-email";
import useSendTestEmail from "@hooks/send-test-email";
import EditableToggleField from "@components/forms/editable-toggle-field";
import GridHeader from "@components/grid-header";
import useUpdateMailingListSetting from "@hooks/update-mailing-list-setting";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const { data: mailing_list, refetch } = useGetMailingListQuery(params.listId);

  const [createWelcomeEmail] = useCreateMailingListWelcomeEmailMutation();
  const { sendTestEmail } = useSendTestEmail();
  const { updateEmailSetting } = useUpdateEmailSetting();
  const { updateSetting } = useUpdateMailingListSetting();
  const handleUpdateEmailSetting = async (values: any) => {
    updateEmailSetting(values).then(() => refetch());
  };
  const { createLiveViewUrl } = useLiveViewUrl();

  const handleCreateWelcomeEmail = useErrorHandler(
    async () => {
      if (!mailing_list) {
        return;
      }
      await createWelcomeEmail(mailing_list.id).unwrap();
      refetch();
    },
    { successMessage: "Welcome email created" },
  );

  if (!mailing_list || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <div>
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
        <BreadcrumbsLastItem text={"Welcome Email"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Welcome Email"} />

      <GridHeader title={"Basic Settings"} />
      <GridItem
        label={"Send New Subscriber Notification"}
        tooltip={
          "Sends an email notification to you every time a new subscriber signs up."
        }
      >
        <EditableToggleField
          defaultChecked={
            mailing_list.is_new_subscriber_email_notification_enabled
          }
          onValue={true}
          offValue={false}
          onSave={async (value) => {
            await updateSetting({
              mailing_list_id: mailing_list.id,
              name: "is_new_subscriber_email_notification_enabled",
              value,
            });
            refetch();
          }}
        />
      </GridItem>
      <GridHeader title={"Welcome Email"} />
      <p className={"mb-4 mt-2"}>
        When enabled, this email is sent to people who subscribed to the mailing
        from a website signup (not by completing an order).
      </p>

      {!mailing_list.welcome_email && (
        <div>
          <button
            className={"btn btn-primary btn-xl"}
            onClick={() => handleCreateWelcomeEmail()}
          >
            Create Welcome Email
          </button>
        </div>
      )}
      {mailing_list.welcome_email && (
        <>
          <GridItem label={"Enable Welcome Email"}>
            <EditableToggleField
              defaultChecked={mailing_list.welcome_email.is_enabled}
              onValue={true}
              offValue={false}
              onSave={async (value) =>
                await handleUpdateEmailSetting({
                  email_id: mailing_list.welcome_email.id,
                  name: "is_enabled",
                  value,
                })
              }
            />
          </GridItem>
          <GridItem label={"Subject"}>
            <EditableField
              initialValues={{
                email_id: mailing_list.welcome_email.id,
                name: "subject",
                value: mailing_list.welcome_email.subject,
              }}
              onSave={handleUpdateEmailSetting}
              display={mailing_list.welcome_email.subject}
            >
              {(props: any) => (
                <TextInput label="Subject" name="value" type="text" />
              )}
            </EditableField>
          </GridItem>
          <GridItem label={"From Name"}>
            <EditableField
              initialValues={{
                email_id: mailing_list.welcome_email.id,
                name: "from_name",
                value: mailing_list.welcome_email.from_name,
              }}
              onSave={handleUpdateEmailSetting}
              display={mailing_list.welcome_email.from_name}
            >
              {(props: any) => (
                <TextInput label="From Name" name="value" type="text" />
              )}
            </EditableField>
          </GridItem>
          <GridItem label={"Reply To Email"}>
            <EditableField
              initialValues={{
                email_id: mailing_list.welcome_email.id,
                name: "reply_to_email",
                value: mailing_list.welcome_email.reply_to_email,
              }}
              onSave={handleUpdateEmailSetting}
              display={mailing_list.welcome_email.reply_to_email}
            >
              {(props: any) => (
                <TextInput label="Reply To Email" name="value" type="text" />
              )}
            </EditableField>
          </GridItem>
          <GridItem label={"Email Content"}>
            <Link
              className={"link"}
              href={`/admin/marketing/lists/${mailing_list.id}/welcome-email/email-builder`}
            >
              Edit Email Content
            </Link>
          </GridItem>
          <GridItem label={"Send Test Email"}>
            <SendTestEmail
              className={"link"}
              onSubmit={async (email) =>
                await sendTestEmail({
                  email,
                  email_id: mailing_list.welcome_email.id,
                })
              }
            />
          </GridItem>
        </>
      )}
    </div>
  );
}
