import * as React from "react";
import {ReactElement, useState} from "react";
import Head from "next/head";
import {NextPageWithLayout} from "../../_app";
import AdminLayout from "../../../components/layout/admin-layout";
import {useAddAccountMutation} from "../../../store/apiSlice";
import {AccountFormFields, AccountValues} from "../../../components/account-form-fields";
import {addError, addSuccess} from "../../../store/messages-slice";
import {scrollToTop} from "../../../utils/scroll-to-top";
import {useAppDispatch} from "../../../store/store";
import {useRouter} from "next/router";

const Page: NextPageWithLayout = () => {
    const [initialValues, setInitialValues] = useState<AccountValues>({
        cmsSecretKey: '',
        productCategoryIds: [],
        cmsApiKey: '',
        name: '',
        storeUrl: ''
    })
    const router = useRouter()
    const dispatch = useAppDispatch()
    const [addAccount] = useAddAccountMutation()

    const createAccount = async (accountValues: AccountValues) => {
        try {
            const account = await addAccount(accountValues).unwrap()
            router.push(`/admin/accounts/${account.id}/edit`).then(() => {
                dispatch(addSuccess("Account created"))
            })
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }
    if (!initialValues) return <>Loading...</>
    return <>
        <Head>
            <title>Edit Account</title>
        </Head>
        <AccountFormFields onSubmit={createAccount} initialValues={initialValues} submitButtonText={"Add Account"}/>

    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Create Account"}>
            {page}
        </AdminLayout>
    )
}