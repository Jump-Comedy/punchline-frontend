import React from "react";

import { ComponentConfig } from "@measured/puck";
import SelectMailingListId from "@components/puck/page-builder/components/select-mailing-list-id";
import MailingListSignUp from "@components/mailing-list-sign-up";

export type SubscribeToMailingListProps = {
  mailing_list_id: string;
};

export const SubscribeToMailingList: ComponentConfig<SubscribeToMailingListProps> =
  {
    label: "Subscribe to Mailing List",
    fields: {
      mailing_list_id: {
        type: "custom",
        render: ({ onChange }) => (
          <SelectMailingListId onSelectMailingList={onChange} />
        ),
      },
    },
    defaultProps: {
      mailing_list_id: "",
    },

    render: ({ mailing_list_id }: SubscribeToMailingListProps) => {
      if (!mailing_list_id) return <div></div>;
      return (
        <div>
          <MailingListSignUp mailingListId={mailing_list_id} />
        </div>
      );
    },
  };
