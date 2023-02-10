import * as React from "react";
import {ReactElement} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import {useGetPayableUsersQuery} from "../../../store/apiSlice";
import {User} from "@medusajs/medusa";
import {TextInput} from "../../../components/forms/text-input";
import {Formik} from "formik";

const Page: NextPageWithLayout = () => {
    const {data: users = [], isLoading} = useGetPayableUsersQuery()

    if (isLoading) return <>Loading...</>
    return <Formik initialValues={{
        amount: 0
    }} onSubmit={() => {
    }
    }>{users && users.length !== 0 && <div className="overflow-x-auto">
        <table className="table w-full">
            <thead>
            <tr>
                <th>Email</th>
                <th>Amount</th>
                <th>Pay</th>
            </tr>
            </thead>
            <tbody>
            {users.map((item: User, idx) => <tr key={item.id}>
                <td>{item.email}</td>
                <td>
                    <TextInput name={`amount.${idx}`} type="text" className="input input-bordered w-full max-w-xs"/>
                </td>
                <td><button className="btn">Pay</button></td>
            </tr>)}
            </tbody>
        </table>
    </div>}</Formik>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Pay People"}>
            {page}
        </AdminLayout>
    )
}