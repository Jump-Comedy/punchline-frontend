"use client";
import { useSelector } from "react-redux";
import { selectAccount, setAccount } from "@store/account-slice";
import { SelectInput } from "@components/forms/select-input";
import {
  MARKETING_STRATEGIES,
  PAYMENT_STRATEGIES,
  REMINDER_OPTIONS,
  SEND_SALE_NOTIFICATIONS_STRATEGIES,
} from "@utils/reference";
import * as React from "react";
import { ToastContainer } from "react-toastify";
import { TextInput } from "@components/forms/text-input";
import CountryField from "@components/forms/countries-field";
import ProvincesField from "@components/forms/provinces-field";
import CurrencyField from "@components/forms/currency-field";
import { useErrorHandler } from "@hooks/error-handler";
import { AccountSettingsTab } from "@components/account-settings-tab";
import { useAppDispatch } from "@store/store";
import {useUpdateIndividualAccountSettingsMutation} from "@store/adsSlice";
import {EditableField} from "@components/forms/editable-field";

export default function Page() {
  const account = useSelector(selectAccount);
  const [updateIndividualAccountSettings] = useUpdateIndividualAccountSettingsMutation();
  const dispatch = useAppDispatch();

    const handleUpdateIndividualSetting = useErrorHandler(
        async (values) => {
            if (!account) return;
            await updateIndividualAccountSettings({
                value: values.value,
                name: values.name,
                account_id: account.id,
            }).unwrap();
        },
        { successMessage: "Updated setting" },
    );

  if (!account) return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      <AccountSettingsTab activeId={"basic"} />

        <div className="overflow-x-auto">
            <table className="table table-lg">
                <tbody>
                <tr>
                    <th className={"bg-gray-50 w-1/4"}>Account Name</th>
                    <td>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>
                                <EditableField
                                    initialValues={{name: "name", value: account.name}}
                                    display={account.name}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={"Add Name"}
                                >
                                    {(props: any) => <TextInput name={"value"}/>}
                                </EditableField>
                            </div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <th className={"bg-gray-50 w-1/4"}>Location</th>
                    <td>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>Country:</div>
                            <div>
                                <EditableField
                                    initialValues={{name: "country", value: account.country}}
                                    display={account.country}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={"Add Country"}
                                >
                                    {(props: any) => <CountryField name={"value"}/>}
                                </EditableField>
                            </div>
                        </div>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>Province:</div>
                            <div>
                                <EditableField
                                    initialValues={{name: "province", value: account.province}}
                                    display={account.province}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={"Add Province"}
                                >
                                    {(props: any) => <ProvincesField name={"value"}/>}
                                </EditableField>
                            </div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <th className={"bg-gray-50 w-1/4"}>Payment</th>
                    <td>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>How do you want to get paid?</div>
                            <div>
                                <EditableField
                                    initialValues={{name: "payment_strategy", value: account.paymentStrategy}}
                                    display={account.paymentStrategy}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={""}
                                >
                                    {(props: any) => <SelectInput
                                        label="How you want to get paid? (can be overridden at event level)"
                                        name="value"
                                        optionDisplayField="name"
                                        optionValueField="id"
                                        defaultDisplay="Select an option"
                                        options={PAYMENT_STRATEGIES}
                                    />}
                                </EditableField>
                            </div>
                        </div>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>Payment Currency:</div>
                            <div>
                                <EditableField
                                    initialValues={{name: "payment_currency", value: account.paymentCurrency}}
                                    display={account.paymentCurrency}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={"Add Payment Currency"}
                                >
                                    {(props: any) =>
                                        <CurrencyField
                                            label={"Payment Currency"}
                                            name={"value"}
                                        />
                                    }
                                </EditableField>
                            </div>
                            <div className={"flex gap-x-2 items-center"}>
                                <div>
                                    <label className="label cursor-pointer">
                                        <span className="label-text">Charge Taxes by Default</span>
                                        <input type="checkbox" defaultChecked className="checkbox"/>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <th className={"bg-gray-50 w-1/4"}>Order Notifications</th>
                    <td>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>Send order sale notification to user who created the event?</div>
                            <div>
                                <EditableField
                                    initialValues={{
                                        name: "send_sale_notifications_strategy",
                                        value: account.sendSaleNotificationsStrategy
                                    }}
                                    display={account.sendSaleNotificationsStrategy}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={"Add Sale Notifications Strategy"}
                                >
                                    {(props: any) =>
                                        <SelectInput
                                            label=""
                                            name="value"
                                            optionDisplayField="name"
                                            optionValueField="id"
                                            defaultDisplay="Select an option"
                                            options={SEND_SALE_NOTIFICATIONS_STRATEGIES}/>
                                    }
                                </EditableField>
                            </div>
                        </div>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>Alternate order notification email:</div>
                            <div>
                                <EditableField
                                    initialValues={{
                                        name: "alternate_order_notification_email",
                                        value: account.alternateOrderNotificationEmail
                                    }}
                                    display={account.alternateOrderNotificationEmail}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={""}
                                >
                                    {(props: any) =>
                                        <TextInput name={"value"}/>
                                    }
                                </EditableField>
                            </div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <th className={"bg-gray-50 w-1/4"}>Customer</th>
                    <td>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>When does the customer get added to the mailing list?</div>
                            <div>
                                <EditableField
                                    initialValues={{
                                        name: "marketing_strategy",
                                        value: account.marketingStrategy
                                    }}
                                    display={account.marketingStrategy}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={""}
                                >
                                    {(props: any) =>
                                        <SelectInput
                                            label=""
                                            name="value"
                                            optionDisplayField="name"
                                            optionValueField="id"
                                            defaultDisplay="Select an option"
                                            options={MARKETING_STRATEGIES}
                                        />
                                    }
                                </EditableField>
                            </div>
                        </div>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>Send 48 hour reminder email:</div>
                            <div>
                                <EditableField
                                    initialValues={{
                                        name: "reminder_notification_strategy",
                                        value: account.reminderNotificationStrategy
                                    }}
                                    display={account.reminderNotificationStrategy}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={""}
                                >
                                    {(props: any) =>
                                        <SelectInput
                                            name="value"
                                            label=""
                                            options={REMINDER_OPTIONS}
                                            optionValueField="id"
                                            optionDisplayField="name"
                                        />
                                    }
                                </EditableField>
                            </div>
                        </div>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>Default email that the customer can reply to:</div>
                            <div>
                                <EditableField
                                    initialValues={{
                                        name: "reply_to_email",
                                        value: account.replyToEmail
                                    }}
                                    display={account.replyToEmail}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={""}
                                >
                                    {(props: any) =>
                                        <TextInput name={"value"}/>
                                    }
                                </EditableField>
                            </div>
                        </div>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>Default sender name that shows up in Customer Inbox for Campaign Emails:</div>
                            <div>
                                <EditableField
                                    initialValues={{
                                        name: "from_email_name",
                                        value: account.fromEmailName
                                    }}
                                    display={account.fromEmailName}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={""}
                                >
                                    {(props: any) =>
                                        <TextInput name={"value"}/>
                                    }
                                </EditableField>
                            </div>
                        </div>
                        <div className={"flex flex-col md:flex-row items-center gap-x-2"}>
                            <div>Message customer sees after they place an order:</div>
                            <div>
                                <EditableField
                                    initialValues={{
                                        name: "order_complete_message",
                                        value: account.orderCompleteMessage
                                    }}
                                    display={account.orderCompleteMessage}
                                    onSave={handleUpdateIndividualSetting}
                                    emptyDisplay={""}
                                >
                                    {(props: any) =>
                                        <TextInput name={"value"} textarea/>
                                    }
                                </EditableField>
                            </div>
                        </div>
                    </td>
                </tr>
                </tbody>
            </table>
        </div>
    </>
  );
}
