import {Form, Formik} from "formik";
import {addError, addSuccess} from "../../../store/messages-slice";
import {TextInput} from "../../../components/forms/text-input";
import * as React from "react";
import {ReactElement} from "react";
import {useAddAdminUserMutation, useGetAccountsQuery, useGetStoresQuery} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {CheckboxInput} from "../../../components/forms/checkbox-input";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";

const Page: NextPageWithLayout = () => {
    const dispatch = useAppDispatch()
    const [addAdminUser] = useAddAdminUserMutation();
    const {data: stores = []} = useGetStoresQuery();
    const {data: accounts = []} = useGetAccountsQuery();


    return  <>
        <Head>
            <title>Create User</title>
        </Head>
        <Formik initialValues={{
            email: '',
            storeIds: [],
            accountIds: []
        }
        } onSubmit={async (values) => {
            try {
                await addAdminUser(values).unwrap()
                dispatch(addSuccess("User successfully created"))
            } catch (e: any) {
                dispatch(addError(e.data.error))
            }
        }}>{props =>
            <Form>
                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <TextInput label="Email" name="email" type="text" className="input input-bordered w-full max-w-xs"/>
                    </div>
                </div>
                <div className="mb-6">
                    <div>
                        <h3>Stores</h3>
                        {stores.map(v => (
                            <div key={v.id} className="form-control">
                                <CheckboxInput label={v.name} name={"storeIds"} value={v.id}/>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mb-6">
                    <div>
                        <h3>Accounts</h3>
                        {accounts.map(v => (
                            <div key={v.id} className="form-control">
                                <CheckboxInput label={v.name} name={"accountIds"} value={v.id}/>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mb-6">
                    <div className="mb-6">
                        <button className="btn btn-active" type="submit">Create User</button>
                    </div>
                </div>
            </Form>}
        </Formik></>


}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Create User"}>
            {page}
        </AdminLayout>
    )
}