import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import {NextPageWithLayout} from "../../../_app";
import {useAppDispatch} from "../../../../store/store";
import {
    useEnablePaymentDestinationMutation,
    useGetAccountLinksNewMutation,
    useLazyGetPaymentAccountsQuery,
    useMarkAsTippingPaymentDestinationMutation
} from "../../../../store/apiSlice";
import {addError} from "../../../../store/messages-slice";
import {PaymentDestination, User} from "../../../../models/models";
import Head from "next/head";
import AdminLayout from "../../../../components/layout/admin-layout";
import {Form, Formik} from "formik";
import {SelectInput} from "../../../../components/forms/select-input";
import {CreateAccountValues} from "../../../../components/resume-stripe-payment-account-button";
import {useRouter, useSearchParams} from "next/navigation";
import {FaCheckCircle, FaSkullCrossbones} from "react-icons/fa";
import {toast} from "react-toastify";
import {toastOptions} from "../../../../utils/toast-options";
import {Message} from "../../../../components/message";
import {PaymentTabs} from "../../../../components/payment-tabs";

const currencies = [{label: "Canadian Dollars", value: "cad"}]
const countries = [{label: "Canada", value: "CA"}]

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const status = searchParams.get("status")
    const [getPaymentAccounts] = useLazyGetPaymentAccountsQuery()
    const [user, setUser] = useState<User>()
    const dispatch = useAppDispatch()
    const [getAccountLinksNew] = useGetAccountLinksNewMutation()
    const [accountId, setAccountId] = useState<string>("")
    const [markAsTippingPaymentDestination] = useMarkAsTippingPaymentDestinationMutation()
    const [enablePaymentDestination] = useEnablePaymentDestinationMutation()
    const [render, setRender] = useState(0)

    useEffect(() => {
        const load = async () => {
            const result = await getPaymentAccounts()
            if (result.error) {
                dispatch(addError(result.error))
            } else {
                setUser(result.data)
            }
        }
        load();
    }, [dispatch, render])

    const markAsTippingPaymentDestinationHandler = async (id: string) => {
        try {
            await markAsTippingPaymentDestination(id).unwrap()
            toast.success(`Account successfully updated`, toastOptions);
            setRender(r => r + 1)
        } catch (e) {
            toast.warning(`Could not update account`, toastOptions);
        }
    }

    const enablePaymentDestinationHandler = async (id: string) => {
        try {
            await enablePaymentDestination(id).unwrap()
            toast.success(`Account successfully updated`, toastOptions);
            setRender(r => r + 1)
        } catch (e) {
            toast.warning(`Could not update account`, toastOptions);
        }
    }
    const addStripeAccount = async (values: CreateAccountValues, accountId: string) => {
        const accountLinks = await getAccountLinksNew({...values, accountId}).unwrap()
        router.push(accountLinks.url)
    }

    const isPaymentDestinationSetup = (pd: PaymentDestination) => {
        return pd.paymentAccount && pd.paymentAccount.details_submitted && pd.paymentAccount.charges_enabled
    }

    if (!user) return <>Loading...</>
    return <>
        <Head>
            <title>Payment Accounts</title>
        </Head>
        <PaymentTabs activeId={"setup-stripe"}/>
        {status === 'success' && <Message message={"Account successfully setup."} type={"success"}/>}
        {status === 'error' && <Message message={"There was a problem setting up the account."} type={"error"}/>}
        {user.participant && !user.paymentDestination && <div className="mt-4 mb-1 alert alert-error shadow-lg">
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>You have a Comic profile setup but have not set an account for tipping. You cannot collect tips until an account has been setup.</span>
            </div>
        </div>}

        {user.accounts.map(account => (
            <div key={account.id} className={"grid grid-cols-1"}>
                <div className={"text-2xl my-6"}>
                    {account.name}
                </div>
                <div className={"flex flex-wrap gap-4"}>
            {account.paymentDestinations.map(pd => (
                    <div key={pd.id} className="card w-96 bg-base-300 shadow-xl">
                        <div className="card-body">
                            <h2 className="card-title">

                                {isPaymentDestinationSetup(pd) ? <FaCheckCircle className={"text-green-700 text-4xl"}/> : <FaSkullCrossbones  className={"text-red-700 text-4xl"}/>}
                                {pd.name} <div className={"badge uppercase"}>{pd.currency}</div>
                            </h2>
                            <div className={"gap-2"}>
                                {pd.paymentAccountId ? <div className={"py-2"}><div className={"bg-gray-300 p-2 rounded-xl"}>{pd.paymentAccountId}</div></div> : <div className={"p-2"}>No account ID found</div>}
                                {pd.enabled && <p className={"p-3"}>This account is used for product sales.</p>}
                                {user?.participant && user?.paymentDestination?.id === pd.id &&
                                    <p className={"p-3"}>This account is used for tips.</p>}

                            </div>
                            <div className="card-actions justify-end">
                                {isPaymentDestinationSetup(pd) && !pd.enabled && <button onClick={() => enablePaymentDestinationHandler(pd.id)}  className={"btn btn-primary btn-sm"}>Use for Product Sales</button>}
                                {isPaymentDestinationSetup(pd) && user?.participant && user?.paymentDestination?.id !== pd.id && <button onClick={() => markAsTippingPaymentDestinationHandler(pd.id)} className={"btn btn-primary btn-sm"}>Use for Tipping</button>}
                            </div>
                        </div>
                    </div>
            ))}


                    <div className="card w-96 bg-base-300 shadow-xl">
                        <div className="card-body justify-center">
                            <button className={"btn btn-primary"} onClick={() => setAccountId(account.id)}>Add Stripe Account</button>
                        </div>
                    </div>


                </div>
                </div>

        ))}


        <div className={`modal ${accountId ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <h3 className="font-bold text-lg">Add Stripe Account</h3>

            <Formik initialValues={{
                currencyCode: currencies[0].value,
                countryCode: countries[0].value
            }} onSubmit={() => {}}>{props => (<Form>
                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <SelectInput label={"Country"} name={"countryCode"} options={countries} optionValueField="value" optionDisplayField="label" />
                    </div>
                </div>
                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <SelectInput label={"Currency"} name={"currencyCode"} options={currencies}  optionValueField="value" optionDisplayField="label" />
                    </div>
                </div>
                <div className="modal-action">
                    <button type={"button"} onClick={() => addStripeAccount(props.values, accountId)} className={"btn btn-primary"}>Add</button>

                    <label htmlFor="my-modal" onClick={() => setAccountId("")} className="btn btn-ghost">Close</label>
                </div>

                </Form>)}</Formik>
            </div>
        </div>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Payment Accounts"}>
            {page}
        </AdminLayout>
    )
}