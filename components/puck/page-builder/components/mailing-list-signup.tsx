
import SelectMailingListId from "@components/puck/page-builder/components/select-mailing-list-id";
import { ComponentConfig } from "@measured/puck";
import LiveViewComponentPreview from "../data-components/live-view-component-preview";
import account from "../fields/account";
import { Account } from "@models/models";
export type MailingListSignupProps = {
  mailing_list_id: string;
};

export const MailingListSignup: ComponentConfig<MailingListSignupProps> =
  {
    label: "Mailing List Signup (Beta)",
    fields: {
      mailing_list_id: {
        type: "custom",
        render: ({ onChange }) => {
          console.log("HERE")
         return  <SelectMailingListId onSelectMailingList={onChange} />
        },
      }
    },
    defaultProps: {
      mailing_list_id: "",
    },

    render: ({
      mailing_list_id,
    }: MailingListSignupProps) => {
      console.log("HERE 2")
      if (!mailing_list_id) return <div>Select a mailing list</div>;
      console.log("HERE 3", mailing_list_id)
      return (
        <LiveViewComponentPreview
        config={{
          type: "MailingListSignup",
          props: {
            id: "mailing_list_signup",
            mailing_list_id: mailing_list_id
          },
        }}
      />
      );
    },
  };
