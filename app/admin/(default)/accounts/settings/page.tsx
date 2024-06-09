"use client";
import { PageName } from "../../../../../components/page-name";
import { useSelector } from "react-redux";
import { selectAccount, setAccount } from "../../../../../store/account-slice";
import { Form, Formik } from "formik";
import { SelectInput } from "../../../../../components/forms/select-input";
import {
  MARKETING_STRATEGIES,
  PAYMENT_STRATEGIES,
  REMINDER_OPTIONS,
  SEND_SALE_NOTIFICATIONS_STRATEGIES,
} from "../../../../../utils/reference";
import * as React from "react";
import { useUpdateAccountSettingsMutation } from "../../../../../store/apiSlice";
import { ToastContainer } from "react-toastify";
import { TextInput } from "../../../../../components/forms/text-input";
import CountryField from "../../../../../components/forms/countries-field";
import ProvincesField from "../../../../../components/forms/provinces-field";
import CurrencyField from "../../../../../components/forms/currency-field";
import { useToastErrorHandler } from "../../../../../hooks/toast-error-handler";
import { AccountSettingsTab } from "../../../../../components/account-settings-tab";
import { CheckboxInput } from "../../../../../components/forms/checkbox-input";
import { useAppDispatch } from "../../../../../store/store";
import { ReminderNotificationStrategy } from "../../../../../models/models";

export default function Page() {

  const account = useSelector(selectAccount);
  const [updateAccountSettings] = useUpdateAccountSettingsMutation();
  const dispatch = useAppDispatch();

  const submit = useToastErrorHandler(async (values: any) => {
    const updated = await updateAccountSettings({
      id: account?.id,
      ...values,
    }).unwrap();
    dispatch(setAccount(updated));
  }, "Settings updated");

  if (!account) return <div>Loading...</div>;
  return (
      <>
          <ToastContainer/>
          <AccountSettingsTab activeId={"basic"}/>

          <Formik
              initialValues={{
                  name: account.name,
                  paymentStrategy: account.paymentStrategy,
                  replyToEmail: account.replyToEmail,
                  fromEmailName: account.fromEmailName,
                  country: account.country,
                  chargeTaxesByDefault: account.chargeTaxesByDefault,
                  province: account.province,
                  sendSaleNotificationsStrategy: account.sendSaleNotificationsStrategy,
                  paymentCurrency: account.paymentCurrency,
                  orderCompleteMessage: account.orderCompleteMessage,
                  marketingStrategy: account.marketingStrategy.toString(),
                  reminderNotificationStrategy: account.reminderNotificationStrategy
                      ? account.reminderNotificationStrategy.toString()
                      : ReminderNotificationStrategy.DO_NOT_SEND,
                  alternateOrderNotificationEmail:
                  account.alternateOrderNotificationEmail,
              }}
              onSubmit={submit}
          >
              {(props) => (
                  <Form>
                      <div className="grid grid-cols-4 auto-cols-min border-gray-400 divide-gray-200 divide-y-2">
                          <div className="bg-gray-100 p-4 font-bold">Account Name</div>
                          <div className="col-span-3 p-4">
                              <TextInput
                                  label={"Account Name (shows in top right)"}
                                  name={"name"}
                              />
                          </div>
                          <div className="bg-gray-100 p-4 font-bold">Location</div>
                          <div className="col-span-3 p-4">
                              <CountryField/>
                              <ProvincesField/>
                          </div>
                          <div className="bg-gray-100 p-4 font-bold">Payment</div>
                          <div className="col-span-3 p-4">
                              <SelectInput
                                  label="How you want to get paid? (can be overridden at event level)"
                                  name="paymentStrategy"
                                  optionDisplayField="name"
                                  optionValueField="id"
                                  defaultDisplay="Select an option"
                                  options={PAYMENT_STRATEGIES}
                              />
                              <CurrencyField
                                  label={"Payment Currency"}
                                  name={"paymentCurrency"}
                              />
                              <CheckboxInput
                                  defaultChecked={props.values.chargeTaxesByDefault}
                                  value={true}
                                  label={
                                      "Charge Taxes by Default (can be overridden at event level)"
                                  }
                                  name={`chargeTaxesByDefault`}
                              />
                          </div>
                          <div className="bg-gray-100 p-4 font-bold">Order Notifications</div>
                          <div className="col-span-3 p-4">
                              <SelectInput
                                  label="Send order sale notification to user who created the event?"
                                  name="sendSaleNotificationsStrategy"
                                  optionDisplayField="name"
                                  optionValueField="id"
                                  defaultDisplay="Select an option"
                                  options={SEND_SALE_NOTIFICATIONS_STRATEGIES}
                              />
                              <TextInput
                                  label={"Alternate Order Notification Email"}
                                  name={"alternateOrderNotificationEmail"}
                              />
                          </div>
                          <div className="bg-gray-100 p-4 font-bold">Customer</div>
                          <div className="col-span-3 p-4">
                              <SelectInput
                                  label="When does customer get added to mailing list?"
                                  name="marketingStrategy"
                                  optionDisplayField="name"
                                  optionValueField="id"
                                  defaultDisplay="Select an option"
                                  options={MARKETING_STRATEGIES}
                              />
                              <SelectInput
                                  name={`reminderNotificationStrategy`}
                                  label={"Send 48 Hour Reminder Email"}
                                  options={REMINDER_OPTIONS}
                                  optionValueField={"id"}
                                  optionDisplayField={"name"}
                              />
                              <TextInput
                                  label={"Default email that customer can reply to"}
                                  name={"replyToEmail"}
                              />
                              <TextInput
                                  label={
                                      "Default sender name that shows up in Customer Inbox for Campaign Emails"
                                  }
                                  name={"fromEmailName"}
                              />
                              <TextInput
                                  label={"Message customer sees after they place an order."}
                                  name={"orderCompleteMessage"}
                                  textarea
                              />
                          </div>
                          <div className="pt-4">
                              <button className={"btn btn-primary"}>Save</button>
                          </div>
                      </div>
                  </Form>
              )}
          </Formik>
      </>
  );
}
