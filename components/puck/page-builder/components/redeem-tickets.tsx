import React from "react";

import { ComponentConfig, FieldLabel } from "@measured/puck";
import VariantSelector, {
  SelectedVariantInfo,
} from "@components/variant-selector";
import RedeemTicket from "@components/redeem-ticket";

export type RedeemTicketsProps = {
  button_label: string;
  success_message: string;
  intro_text: string;
  variant_id: string;
};

export const RedeemTickets: ComponentConfig<RedeemTicketsProps> = {
  label: "Redeem Tickets",
  fields: {
    button_label: {
      label: "Submit Button Label",
      type: "text",
    },
    intro_text: {
      label: "Intro Text",
      type: "textarea",
    },
    success_message: {
      label: "Success Message",
      type: "textarea",
    },
    variant_id: {
      type: "custom",
      render: ({ onChange }) => {
        return (
          <div>
            <FieldLabel label={"Event Information"} />
            <VariantSelector
              isMulti={false}
              onChange={(variant_info) => {
                onChange((variant_info as SelectedVariantInfo).id);
              }}
            />
          </div>
        );
      },
    },
  },
  defaultProps: {
    variant_id: "",
    intro_text: "Please enter the code from your ticket.",
    success_message: "You have successfully redeemed you code!",
    button_label: "Redeem Code",
  },

  render: ({
    button_label,
    success_message,
    variant_id,
    intro_text,
  }: RedeemTicketsProps) => {
    return (
      <div>
        <RedeemTicket
          intro_text={intro_text}
          button_label={button_label}
          success_message={success_message}
          variant_id={variant_id}
        />
      </div>
    );
  },
};
