"use client";
import { SelectInput } from "@components/forms/select-input";
import {
  getNameFromId,
  MARKETING_STRATEGIES,
  PAYMENT_STRATEGIES,
  REMINDER_OPTIONS,
  SEND_SALE_NOTIFICATIONS_STRATEGIES,
} from "@utils/reference";
import * as React from "react";
import { TextInput } from "@components/forms/text-input";
import CountryField from "@components/forms/countries-field";
import ProvincesField from "@components/forms/provinces-field";
import CurrencyField from "@components/forms/currency-field";
import { useErrorHandler } from "@hooks/error-handler";
import { AccountSettingsTab } from "@components/account-settings-tab";
import { useUpdateIndividualAccountSettingsMutation } from "@store/adsSlice";
import { EditableField } from "@components/forms/editable-field";
import { useAccount } from "@hooks/account";
import GridItem from "@components/grid-item";
import EditableToggleField from "@components/forms/editable-toggle-field";
import {
  MarketingStrategy,
  ReminderNotificationStrategy,
  SendSaleNotificationsStrategy,
} from "@models/models";

export default function Page() {
  const { account, refetch } = useAccount();
  const [updateIndividualAccountSettings] =
    useUpdateIndividualAccountSettingsMutation();

  const handleUpdateIndividualSetting = useErrorHandler(
    async (values) => {
      if (!account) return;
      await updateIndividualAccountSettings({
        value: values.value,
        name: values.name,
        account_id: account.id,
      }).unwrap();
      refetch();
    },
    { successMessage: "Updated setting" },
  );

  if (!account) return <div>Loading...</div>;
  return (
    <>
      <AccountSettingsTab activeId={"basic"} />
      <div className={"flex flex-col gap-4"}>
        <GridItem
          label={"Account Name"}
          tooltip={
            "Your account name. This shows up in the top-right corner of the app."
          }
        >
          <EditableField
            initialValues={{ name: "name", value: account.name }}
            display={account.name}
            onSave={handleUpdateIndividualSetting}
            emptyDisplay={"Add Name"}
          >
            {(props: any) => <TextInput name={"value"} />}
          </EditableField>
        </GridItem>
        <GridItem label={"Country"}>
          <EditableField
            initialValues={{
              name: "country",
              value: account.country,
            }}
            display={account.country}
            onSave={handleUpdateIndividualSetting}
            emptyDisplay={"Add Country"}
          >
            {(props: any) => <CountryField name={"value"} />}
          </EditableField>
        </GridItem>
        <GridItem
          label={"Province/State"}
          tooltip={
            "This is used in tax calculation for items like gift cards and passes."
          }
        >
          <EditableField
            initialValues={{
              name: "province",
              value: account.province,
            }}
            display={account.province}
            onSave={handleUpdateIndividualSetting}
            emptyDisplay={"Add Province"}
          >
            {(props: any) => <ProvincesField name={"value"} />}
          </EditableField>
        </GridItem>
        <GridItem
          label={"Payment Type"}
          tooltip={
            "This is the default setting on how you want to get paid. This can be overridden for each event."
          }
        >
          <EditableField
            initialValues={{
              name: "payment_strategy",
              value: account.paymentStrategy,
            }}
            display={getNameFromId(account.paymentStrategy, PAYMENT_STRATEGIES)}
            onSave={handleUpdateIndividualSetting}
            emptyDisplay={""}
          >
            {(props: any) => (
              <SelectInput
                name="value"
                optionDisplayField="name"
                optionValueField="id"
                defaultDisplay="Select an option"
                options={PAYMENT_STRATEGIES}
              />
            )}
          </EditableField>
        </GridItem>
        <GridItem
          label={"Payment Currency"}
          tooltip={
            "The currency you want to get paid in. Exchange rates apply if you sell in a different currency than what is specified here."
          }
        >
          <EditableField
            initialValues={{
              name: "payment_currency",
              value: account.paymentCurrency,
            }}
            display={account.paymentCurrency.toUpperCase()}
            onSave={handleUpdateIndividualSetting}
            emptyDisplay={"Add Payment Currency"}
          >
            {(props: any) => <CurrencyField name={"value"} />}
          </EditableField>
        </GridItem>
        <GridItem label={"Charge Taxes by Default"}>
          <EditableToggleField
            defaultChecked={account.chargeTaxesByDefault}
            onValue={true}
            onText={
              "Taxes are charged by default. You can change this at event level."
            }
            offText={
              "Taxes are not charged by default. You can change this at event level."
            }
            offValue={false}
            onSave={(value) =>
              handleUpdateIndividualSetting({
                name: "charge_taxes_by_default",
                value,
                account_id: account.id,
              })
            }
          />
        </GridItem>
        <GridItem
          label={"Send Sale Notifications"}
          tooltip={
            "Default value of sending sale notification for events. This can be overridden for each event."
          }
        >
          <EditableToggleField
            defaultChecked={
              account.sendSaleNotificationsStrategy === null ||
              account.sendSaleNotificationsStrategy ===
                SendSaleNotificationsStrategy.SEND
            }
            onValue={SendSaleNotificationsStrategy.SEND}
            onText={
              "Sale notifications are being sent by default. This can be changed at event level."
            }
            offText={
              "Sale notifications are not being sent by default. This can be changed at event level."
            }
            offValue={SendSaleNotificationsStrategy.DO_NOT_SEND}
            onSave={(value) =>
              handleUpdateIndividualSetting({
                name: "send_sale_notifications_strategy",
                value,
                account_id: account.id,
              })
            }
          />
        </GridItem>
        <GridItem
          label={"Alternate Notification Email"}
          tooltip={
            "By default, notifications are sent to the person who created the event. If you want to change that and specify a different email instead, do it here."
          }
        >
          <EditableField
            initialValues={{
              name: "alternate_order_notification_email",
              value: account.alternateOrderNotificationEmail,
            }}
            display={account.alternateOrderNotificationEmail}
            onSave={handleUpdateIndividualSetting}
            emptyDisplay={""}
          >
            {(props: any) => <TextInput name={"value"} />}
          </EditableField>
        </GridItem>
        <GridItem
          label={"Add Customer to Mailing List"}
          tooltip={
            "Specify whether a customer must check a box before being added to mailing list."
          }
        >
          <EditableToggleField
            defaultChecked={
              account.marketingStrategy === null ||
              account.marketingStrategy === MarketingStrategy.OPT_IN
            }
            onValue={MarketingStrategy.ADD_AUTOMATICALLY}
            onText={
              "Customers are being added to mailing list automatically without requiring a checkbox to be checked."
            }
            offText={
              "Customers have to click a checkbox during checkout to be added to mailing list."
            }
            offValue={MarketingStrategy.OPT_IN}
            onSave={(value) =>
              handleUpdateIndividualSetting({
                name: "marketing_strategy",
                value,
                account_id: account.id,
              })
            }
          />
        </GridItem>
        <GridItem
          label={"Reminder Email"}
          tooltip={
            "Default value for sending an event reminder email to people who bought tickets. This can be changed at the event level."
          }
        >
          <EditableToggleField
            defaultChecked={
              account.reminderNotificationStrategy ===
              ReminderNotificationStrategy.SEND_DEFAULT
            }
            onValue={ReminderNotificationStrategy.SEND_DEFAULT}
            onText={
              "Reminder emails are being sent by default. This can be changed at event level."
            }
            offText={
              "Reminder emails are not being sent by default. This can be changed at event level."
            }
            offValue={ReminderNotificationStrategy.DO_NOT_SEND}
            onSave={(value) =>
              handleUpdateIndividualSetting({
                name: "reminder_notification_strategy",
                value,
                account_id: account.id,
              })
            }
          />
        </GridItem>
        <GridItem
          label={"Reply To Email"}
          tooltip={
            "This is the default email customers reply to when you send marketing emails out."
          }
        >
          <EditableField
            initialValues={{
              name: "reply_to_email",
              value: account.replyToEmail,
            }}
            display={account.replyToEmail}
            onSave={handleUpdateIndividualSetting}
            emptyDisplay={""}
          >
            {(props: any) => <TextInput name={"value"} />}
          </EditableField>
        </GridItem>
        <GridItem
          label={"From Email name"}
          tooltip={
            "What the customer sees in their inbox when receiving an email from you."
          }
        >
          <EditableField
            initialValues={{
              name: "from_email_name",
              value: account.fromEmailName,
            }}
            display={account.fromEmailName}
            onSave={handleUpdateIndividualSetting}
            emptyDisplay={""}
          >
            {(props: any) => <TextInput name={"value"} />}
          </EditableField>
        </GridItem>
        <GridItem
          label="Order Complete Message"
          tooltip={
            "Any messaging you want the customer to see after they place an order. This shows up on the order complete page after they have made the purchase."
          }
        >
          <EditableField
            initialValues={{
              name: "order_complete_message",
              value: account.orderCompleteMessage,
            }}
            display={account.orderCompleteMessage}
            onSave={handleUpdateIndividualSetting}
            emptyDisplay={"No custom message"}
          >
            {(props: any) => <TextInput name={"value"} textarea />}
          </EditableField>
        </GridItem>
      </div>
    </>
  );
}
