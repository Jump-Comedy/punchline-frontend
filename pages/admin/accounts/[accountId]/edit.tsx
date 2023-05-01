import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import Head from "next/head";
import {NextPageWithLayout} from "../../../_app";
import AdminLayout from "../../../../components/layout/admin-layout";
import {useLazyGetAccountQuery, useUpdateAccountMutation} from "../../../../store/apiSlice";
import {Account} from "../../../../models/models";
import {useSearchParams} from "next/navigation";
import Link from "next/link";
import {AccountFormFields, AccountValues} from "../../../../components/account-form-fields";
import {isAccount} from "../../../../guards/isAccount";
import {addError, addSuccess} from "../../../../store/messages-slice";
import {scrollToTop} from "../../../../utils/scroll-to-top";
import {useAppDispatch} from "../../../../store/store";

const Page: NextPageWithLayout = () => {
    const searchParams = useSearchParams()
    const accountId = searchParams.get("accountId")
    const [getAccount] = useLazyGetAccountQuery()
    const [account, setAccount] = useState<Account>()
    const [initialValues, setInitialValues] = useState<AccountValues>()
    const [updateAccount] = useUpdateAccountMutation()
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (!accountId) return
        const load = async () => {
            const result = (await getAccount(accountId as string)).data
            if (isAccount(result)) {
                setAccount(result)
                setInitialValues({
                    name: result.name,
                    cmsApiKey: result.cmsApiKey,
                    cmsSecretKey: result.cmsSecretKey,
                    storeUrl: result.storeUrl,
                    productCategoryIds: result.productCategories.map(pc => pc.id)
                })
            }
        }
        load()
    }, [accountId])

    const saveAccount = async (accountValues: AccountValues) => {
        try {
            await updateAccount({accountId, ...accountValues}).unwrap()
            dispatch(addSuccess("Account updated"))
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }
    if (!account || !initialValues) return <>Loading...</>
    return <>
        <Head>
            <title>Edit Account</title>
        </Head>
        <AccountFormFields onSubmit={saveAccount} initialValues={initialValues} submitButtonText={"Save Account"}/>
        {account.users.map(user => (<><Link className={"btn btn-link"} href={`/admin/users/${user.id}`}>{user.email}</Link><br/></>))}

    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Edit Account"}>
            {page}
        </AdminLayout>
    )
}