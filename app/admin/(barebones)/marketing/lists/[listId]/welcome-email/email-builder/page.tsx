"use client";
import HtmlBuilder2 from "@components/html-builder2";
import * as React from "react";
import useMailingList from "@hooks/mailing-list";
import { useRouter } from "next/navigation";
import useUpdateEmailContent from "@hooks/update-email-content";

export default function Page() {
  const { mailing_list } = useMailingList();
  const router = useRouter();
  const { updateContent } = useUpdateEmailContent();

  if (!mailing_list) return <div>Loading...</div>;
  return (
    <div>
      <div>
        <HtmlBuilder2
          back_label={"Back to Email Settings"}
          onBack={() =>
            router.push(
              `/admin/marketing/lists/${mailing_list.id}/welcome-email`,
            )
          }
          title={"Welcome Email"}
          initial_data={
            mailing_list.welcome_email.content
              ? mailing_list.welcome_email.content
              : "{}"
          }
          onSave={async (content, body) => {
            updateContent({
              email_id: mailing_list.welcome_email.id,
              content: JSON.stringify(content),
              body,
            });
            router.push(
              `/admin/marketing/lists/${mailing_list.id}/welcome-email`,
            );
          }}
        />
      </div>
    </div>
  );
}
