
import SelectMailingListId from "@components/puck/page-builder/components/select-mailing-list-id";
import { ComponentConfig } from "@measured/puck";
import LiveViewComponentPreview from "../data-components/live-view-component-preview";
import account from "../fields/account";
import { Account } from "@models/models";
export type MailingListSignupProps = {
  mailing_list_id: string;
  account?: Account;
};

export const MailingListSignup: ComponentConfig<MailingListSignupProps> =
  {
    label: "Mailing List Signup (Beta)",
    fields: {
      account: account,
      mailing_list_id: {
        type: "custom",
        render: ({ onChange }) => (
          <SelectMailingListId onSelectMailingList={onChange} />
        ),
      }
    },
    defaultProps: {
      mailing_list_id: "",
    },

    render: ({
      mailing_list_id,
    }: MailingListSignupProps) => {
      if (!mailing_list_id || !account) return <div>Select a mailing list</div>;
      return (
        <LiveViewComponentPreview
        config={{
          type: "MailingListSignup",
          props: {
            id: "mailing_list_signup",
            account: account,
            brand_id: localStorage.getItem("brand_id"),
          },
        }}
      />
      );
    },
  };
