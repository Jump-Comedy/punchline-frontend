"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../../../../../store/store";
import {
  useDeletePaymentDestinationMutation,
  useEnablePaymentDestinationMutation,
  useGetAccountLinksNewMutation,
  useLazyGetPaymentAccountsQuery,
  useMarkAsTippingPaymentDestinationMutation,
} from "../../../../../store/apiSlice";
import { addError } from "../../../../../store/messages-slice";
import {
  CreateAccountValues,
  PaymentDestination,
  User,
} from "../../../../../models/models";
import Head from "next/head";
import { Form, Formik } from "formik";
import { SelectInput } from "../../../../../components/forms/select-input";
import {
  ReadonlyURLSearchParams,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { FaCheckCircle, FaExclamation } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "../../../../../utils/toast-options";
import { Message } from "../../../../../components/message";
import { PaymentTabs } from "../../../../../components/payment-tabs";
import { PageName } from "../../../../../components/page-name";
import ComicProfileNotSetupMessage from "../../../../../components/comic-profile-not-setup-message";
import TableActionHeader from "../../../../../components/tables/table-action-header";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import { selectAccount } from "../../../../../store/account-slice";
import { useSelector } from "react-redux";
import { formatDate } from "../../../../../utils/date";

const currencies = [
  { label: "Canadian Dollars", value: "cad" },
  { label: "US Dollars", value: "usd" },
];
const countries = [
  { label: "Canada", value: "CA" },
  { label: "USA", value: "US" },
];

export default function Page() {
  const router = useRouter();
  const account = useSelector(selectAccount);
  const searchParams = useSearchParams() as ReadonlyURLSearchParams;
  const status = searchParams.get("status");
  const [getPaymentAccounts] = useLazyGetPaymentAccountsQuery();
  const [user, setUser] = useState<User>();
  const dispatch = useAppDispatch();
  const [getAccountLinksNew] = useGetAccountLinksNewMutation();
  const [deletePaymentDestination] = useDeletePaymentDestinationMutation();
  const [accountId, setAccountId] = useState<string>("");
  const [markAsTippingPaymentDestination] =
    useMarkAsTippingPaymentDestinationMutation();
  const [enablePaymentDestination] = useEnablePaymentDestinationMutation();
  const [render, setRender] = useState(0);
  const [redirectingToStripe, setRedirectingToStripe] = useState(false);

  useEffect(() => {
    if (!account) return;
    const load = async () => {
      const result = await getPaymentAccounts();
      if (result.error) {
        dispatch(addError(result.error));
      } else {
        const user = structuredClone(result.data) as User;
        user.accounts = user.accounts.filter((a) => a.id === account.id);
        if (
          user.accounts[0].paymentDestinations &&
          user.accounts[0].paymentDestinations.length
        ) {
          user.accounts[0].paymentDestinations.sort((a, b) =>
            b.created_at.toString().localeCompare(a.created_at.toString()),
          );
        }
        setUser(user);
      }
    };
    load();
  }, [dispatch, render, account, getPaymentAccounts]);

  const deletePaymentDestinationHandler = async (id: string) => {
    try {
      await deletePaymentDestination(id).unwrap();
      toast.success(`Account removed`, toastOptions);
      setRender((r) => r + 1);
    } catch (e) {
      toast.warning(`Could not remove account`, toastOptions);
    }
  };
  const markAsTippingPaymentDestinationHandler = async (id: string) => {
    try {
      await markAsTippingPaymentDestination(id).unwrap();
      toast.success(`Account successfully updated`, toastOptions);
      setRender((r) => r + 1);
    } catch (e) {
      toast.warning(`Could not update account`, toastOptions);
    }
  };

  const enablePaymentDestinationHandler = async (id: string) => {
    try {
      await enablePaymentDestination(id).unwrap();
      toast.success(`Account successfully updated`, toastOptions);
      setRender((r) => r + 1);
    } catch (e) {
      toast.warning(`Could not update account`, toastOptions);
    }
  };
  const addStripeAccount = async (
    values: CreateAccountValues,
    accountId: string,
  ) => {
    setRedirectingToStripe(true);
    const accountLinks = await getAccountLinksNew({
      ...values,
      accountId,
    }).unwrap();
    router.push(accountLinks.url);
  };

  const isPaymentDestinationSetup = (pd: PaymentDestination) => {
    return (
      pd.paymentAccount &&
      pd.paymentAccount.details_submitted &&
      pd.paymentAccount.charges_enabled
    );
  };

  if (!user || !account) return <>Loading...</>;
  return (
    <>
      <Head>
        <title>Payment Accounts</title>
      </Head>
      <div className={"flex flex-col gap-y-4"}>
        {status === "success" && (
          <Message message={"Account successfully setup."} type={"success"} />
        )}
        {status === "error" && (
          <Message
            message={"There was a problem setting up the account."}
            type={"error"}
          />
        )}
        {user.participant && !user.paymentDestination && (
          <ComicProfileNotSetupMessage />
        )}

        <div>
          <PageName title={"Payment Methods"} />
          <p>This page is where you can add Stripe accounts.</p>
        </div>

        <PaymentTabs activeId={"setup-stripe"} />
        {user.accounts.map((account) => (
          <div key={account.id} className={"grid grid-cols-1"}>
            <TableActionHeader
              linkText={"Add Stripe Account"}
              onClick={() => setAccountId(account.id)}
              title={`Stripe accounts for ${account.name}`}
              description={""}
            />
            {account.paymentDestinations &&
              account.paymentDestinations.length !== 0 && (
                <TableWrapper>
                  <thead className="bg-gray-50">
                    <TableColumn heading={true}>Enabled</TableColumn>
                    <TableColumn heading={true}>Type</TableColumn>
                    <TableColumn heading={true}>Currency</TableColumn>
                    <TableColumn heading={true}>Account ID</TableColumn>
                    <TableColumn heading={true}>Used for Sales</TableColumn>
                    <TableColumn heading={true}>Used for Tipping</TableColumn>
                    <TableColumn heading={true}>Created</TableColumn>
                    <TableColumn heading={true}>Remove</TableColumn>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {account.paymentDestinations.map((pd) => (
                      <tr key={pd.id}>
                        <TableColumn>
                          {isPaymentDestinationSetup(pd) ? (
                            <FaCheckCircle
                              className={"text-green-700 text-xl"}
                            />
                          ) : (
                            <FaExclamation
                              className={"text-yellow-500 text-xl"}
                            />
                          )}
                        </TableColumn>
                        <TableColumn>{pd.name}</TableColumn>
                        <TableColumn>{pd.currency}</TableColumn>
                        <TableColumn>
                          {pd.paymentAccountId
                            ? pd.paymentAccountId
                            : "No account ID found"}
                        </TableColumn>
                        <TableColumn>
                          {pd.enabled && (
                            <FaCheckCircle
                              className={"text-green-700 text-xl"}
                            />
                          )}
                          {isPaymentDestinationSetup(pd) && !pd.enabled && (
                            <button
                              onClick={() =>
                                enablePaymentDestinationHandler(pd.id)
                              }
                              className={"btn btn-accent btn-xs"}
                            >
                              Use for Sales
                            </button>
                          )}
                        </TableColumn>
                        <TableColumn>
                          {user?.participant &&
                            user?.paymentDestination?.id === pd.id && (
                              <FaCheckCircle
                                className={"text-green-700 text-xl"}
                              />
                            )}
                          {isPaymentDestinationSetup(pd) &&
                            user?.participant &&
                            user?.paymentDestination?.id !== pd.id && (
                              <button
                                onClick={() =>
                                  markAsTippingPaymentDestinationHandler(pd.id)
                                }
                                className={"btn btn-accent btn-xs"}
                              >
                                Use for Tipping
                              </button>
                            )}
                        </TableColumn>
                        <TableColumn>{formatDate(pd.created_at)}</TableColumn>
                        <TableColumn>
                          <button
                            onClick={() =>
                              deletePaymentDestinationHandler(pd.id)
                            }
                            className={"btn btn-warning btn-xs"}
                          >
                            Remove
                          </button>
                        </TableColumn>
                      </tr>
                    ))}
                  </tbody>
                </TableWrapper>
              )}
          </div>
        ))}

        <div className={`modal ${accountId ? "modal-open" : ""}`}>
          <div className="modal-box">
            <h3 className="font-bold text-lg">Add Stripe Account</h3>

            <Formik
              initialValues={{
                currencyCode: currencies[0].value,
                countryCode: countries[0].value,
              }}
              onSubmit={() => {}}
            >
              {(props) => (
                <Form>
                  <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                      <SelectInput
                        label={"Country"}
                        name={"countryCode"}
                        options={countries}
                        optionValueField="value"
                        optionDisplayField="label"
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                      <SelectInput
                        label={"Currency"}
                        name={"currencyCode"}
                        options={currencies}
                        optionValueField="value"
                        optionDisplayField="label"
                      />
                    </div>
                  </div>
                  <div className="modal-action">
                    <button
                      type={"button"}
                      onClick={() => addStripeAccount(props.values, accountId)}
                      className={`btn btn-primary`}
                    >
                      {redirectingToStripe ? "Redirecting to Stripe..." : "Add"}
                    </button>

                    <label
                      htmlFor="my-modal"
                      onClick={() => setAccountId("")}
                      className="btn btn-ghost"
                    >
                      Close
                    </label>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
}
