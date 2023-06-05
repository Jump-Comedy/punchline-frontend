"use client"
import {
    useAddAccountMutation,
    useAddProductCategoryToAccountMutation,
    useGetPaymentAccountsQuery
} from "../../../../store/apiSlice";
import TableActionHeader from "../../../../components/tables/table-action-header";
import {Form, Formik} from "formik";
import {TextInput} from "../../../../components/forms/text-input";
import {useEffect, useState} from "react";
import Link from "next/link";
import {toastOptions} from "../../../../utils/toast-options";
import {toast, ToastContainer} from "react-toastify";
import {PageName} from "../../../../components/page-name";
import * as React from "react";

export default function Page() {

    const {data: user, refetch: paymentAccountsRefetch} = useGetPaymentAccountsQuery()
    const [addAccount] = useAddAccountMutation()
    const [addProductCategoryToAccount] = useAddProductCategoryToAccountMutation()
    const [render, setRender] = useState(0)

    useEffect(() => {
        paymentAccountsRefetch()
    }, [render, paymentAccountsRefetch])

    const [showCreateAccountModal, setShowCreateAccountModal] = useState(false)
    const [showCreateCategoryModal, setShowCreateCategoryModal] = useState(false)
    const [accountId, setAccountId] = useState("")

    if (user === undefined) return <div>Loading...</div>
    return <>
        <PageName title={"Accounts and Categories"}/>
        <p className={"mt-2 text-sm text-gray-700"}>
            Accounts and Categories can be used to manage multiple shows for different partners easily.
        </p>
        <p className={"mt-2 text-sm text-gray-700"}>
            <span className={"font-semibold"}>Accounts</span> are specific to payment destinations. For example,
             all events belonging to a particular account have their payouts sent to the Stripe account associated with
            that account.  If you would like to receive payouts for events to different Stripe accounts, you should create a separate account.

        </p>
        <p className={"mb-4 mt-2 text-sm text-gray-700"}>
            <span className={"font-semibold"}>Categories</span> can be used to manage a different set of shows. For example, if you
            are a promoter who wants to manage shows for two different partners (e.g., clubs) but want each club to have their own
            dedicated page where shows are listed, create a category and associate each event with the category (in the event edit page).
        </p>


        <TableActionHeader title={"My Accounts"}
                           description={"Accounts and categories that you can use to manage your events"}
                           onClick={(e: any) => {
                               e.preventDefault();
                               setShowCreateAccountModal(true)
                           }} linkText={"Add Account"}
        />
        <ul role="list" className="divide-y divide-gray-100">
            {user.accounts.map(account =>
                <li key={account.id} className="flex justify-between gap-x-6 py-5">
                    <div className="flex gap-x-4">
                        <div className="min-w-0 flex-auto">
                            <p className="text-sm font-semibold leading-6 text-gray-900">{account.name}</p>
                            <p className="mt-1 truncate text-xs leading-5 text-gray-500">
                                {account.productCategories.length !== 0 ? <>Categories in this
                                        account: {account.productCategories.map((pc, i) => <span key={pc.id} className={"font-semibold"}>{pc.name}{account.productCategories.length-1 !== i ? ", " : ""}</span>)}.</>
                                    : <>There are no categories associated with this account. Add one to start.</>}
                            </p>
                            <p className="mt-1 truncate text-xs leading-5 text-gray-500">To add Stripe accounts, <Link className={"text-indigo-600"} href={"/admin/accounts/payment"}>go to the payment accounts page.</Link></p>
                        </div>
                    </div>
                    <div className="mt-3">
                        <Link
                            href="app/admin/(default)/accounts/page#"
                            onClick={(e: any) => {
                                e.preventDefault();
                                setAccountId(account.id);
                                setShowCreateCategoryModal(true)
                            }}
                            className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                        >
                            Add Category to Account
                        </Link>
                    </div>
                </li>
            )}
        </ul>

        <div className={`modal ${showCreateAccountModal ? 'modal-open' : ''}`}>
            <Formik initialValues={{}} onSubmit={async (values) => {
                try {
                    await addAccount({...values, params: {addUser: true}}).unwrap()
                    setShowCreateAccountModal(false)
                    setRender(r => r + 1)
                    toast.success("Account successfully added", toastOptions)
                } catch (e: any) {
                    toast.warning("Account could not be added", toastOptions)
                }
            }}>{props =>
                <Form>
                    <div className="relative z-10" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
                        <div className="fixed inset-0 z-10 overflow-y-auto">
                            <div
                                className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                                <div
                                    className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                                    <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                                        <div className="sm:flex sm:items-start">
                                            <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                                                <h3 className="text-base font-semibold leading-6 text-gray-900"
                                                    id="modal-title">Add Account</h3>
                                                <div className="mt-2">
                                                    <TextInput name={"name"}/>


                                                    <p className="mt-2 text-sm text-gray-500">Give the account a name.
                                                        You can add event categories and Stripe accounts to this account after you
                                                        create it.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                                        <button type="submit"
                                                className="inline-flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 sm:ml-3 sm:w-auto"
                                        >
                                            Create
                                        </button>
                                        <button
                                            onClick={() => setShowCreateAccountModal(false)}
                                            type="button"
                                            className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto">Cancel
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Form>}</Formik></div>


        <div className={`modal ${showCreateCategoryModal ? 'modal-open' : ''}`}>
            <Formik enableReinitialize={true} initialValues={{name: '', accountId: accountId, handle: 'example'}}
                    onSubmit={async (values) =>  {
                        try {
                            await addProductCategoryToAccount(values).unwrap()
                            setShowCreateCategoryModal(false)
                            setRender(r => r + 1)
                            toast.success("Category added", toastOptions)
                        } catch (e: any) {
                            toast.warning("Could not add category", toastOptions)
                        }
                    } }>{props =>
                <Form className={"grid grid-cols-1 gap-8"}>
                    <div className="relative z-10" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
                        <div className="fixed inset-0 z-10 overflow-y-auto">
                            <div
                                className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                                <div
                                    className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                                    <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                                        <div className="sm:flex sm:items-start">
                                            <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                                                <h3 className="text-base font-semibold leading-6 text-gray-900"
                                                    id="modal-title">Add Category</h3>
                                                <div className="mt-2">
                                                    <TextInput label={"Category Name"} name={"name"}/>
                                                    <TextInput label={"URL Suffix"} name={"handle"}/>

                                                    <p className="text-sm text-gray-500">The URL Suffix will be your URL
                                                        at https://mycomedytickets.com/{props.values.handle}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                                        <button type="submit"
                                                className="inline-flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 sm:ml-3 sm:w-auto"
                                        >
                                            Create
                                        </button>
                                        <button
                                            onClick={() => setShowCreateCategoryModal(false)}
                                            type="button"
                                            className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto">Cancel
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Form>}</Formik><ToastContainer/></div>

    </>
}