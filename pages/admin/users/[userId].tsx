import {Form, Formik} from "formik";
import {addError, addSuccess} from "../../../store/messages-slice";
import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import {
    useGetAccountsQuery,
    useGetStoresQuery, useLazyGetUserQuery,
    useUpdateAdminUserMutation
} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {CheckboxInput} from "../../../components/forms/checkbox-input";
import {useRouter} from "next/router";
import {NextPageWithLayout} from "../../_app";
import AdminLayout from "../../../components/layout/admin-layout";
import {User} from "../../../models/models";
import {isAdminUser} from "../../../hooks/admin-user";
import Head from "next/head";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {userId} = router.query
    const dispatch = useAppDispatch()
    const [updateAdminUser] = useUpdateAdminUserMutation()
    const {data: stores = []} = useGetStoresQuery();
    const {data: accounts = []} = useGetAccountsQuery();
    const [getUser] = useLazyGetUserQuery();
    const [storeIdsForAdminUser, setStoreIdsForAdminUser] = useState<string[]>([])
    const [accountIdsForAdminUser, setAccountIdsForAdminUser] = useState<string[]>([])
    const [adminUser, setAdminUser] = useState<User>()

    useEffect(() => {
        if (!userId) return;

        const load = async () => {
            const user = await getUser(userId as string)
            if (isAdminUser(user.data)) {
                setStoreIdsForAdminUser(user.data?.stores.map(s => s.id))
                setAccountIdsForAdminUser(user.data?.accounts.map(s => s.id))
                setAdminUser(user.data)
            }

        }
        load()
    }, [userId, getUser] )

    return <>
        <Head>
            <title>Edit User</title>
        </Head>
        {adminUser && <><h3 className={"mb-6"}>Editing {adminUser.email}</h3>  <Formik initialValues={{
            id: adminUser.id,
            storeIds: adminUser.stores.map(s => s.id),
            accountIds: adminUser.accounts.map(a=> a.id)

        }
        } onSubmit={async (values) => {
            try {
               await updateAdminUser(values).unwrap()
                dispatch(addSuccess("User successfully updated"))
            } catch (e: any) {
                dispatch(addError(e.data.error))
            }
        }}>{props =>
            <Form>
                <div className="mb-6">
                    <div>
                        <h3>Stores</h3>
                        {stores.map(v => (
                            <div key={v.id} className="form-control">
                                <CheckboxInput label={v.name} defaultChecked={storeIdsForAdminUser.includes(v.id)} name="storeIds" value={v.id} />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mb-6">
                    <div>
                        <h3>Accounts</h3>
                        {accounts.map(v => (
                            <div key={v.id} className="form-control">
                                <CheckboxInput label={v.name} defaultChecked={accountIdsForAdminUser.includes(v.id)} name="accountIds" value={v.id} />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mb-6">
                    <div className="mb-6">
                        <button className="btn btn-active" type="submit">Save User</button>
                    </div>
                </div>
            </Form>}
        </Formik></>}</>


}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Edit User"}>
            {page}
        </AdminLayout>
    )
}