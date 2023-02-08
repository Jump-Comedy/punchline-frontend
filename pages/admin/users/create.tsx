import {Form, Formik} from "formik";
import {addError, addSuccess} from "../../../store/messages-slice";
import {TextInput} from "../../../components/forms/text-input";
import * as React from "react";
import {useAddAdminUserMutation, useGetProductsQuery, useGetVenuesQuery} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {CheckboxInput} from "../../../components/forms/checkbox-input";
import {ReactElement} from "react";
import AdminLayout2 from "../../../components/layout/admin-layout2";
import {NextPageWithLayout} from "../../_app";

const Page: NextPageWithLayout = () => {
    const dispatch = useAppDispatch()
    const [addAdminUser] = useAddAdminUserMutation();
    const {data: venues = []} = useGetVenuesQuery();
    const {data: products = []} = useGetProductsQuery();

    return  <Formik initialValues={{
            email: '',
            productIds: [],
            venueIds: []
        }
        } onSubmit={async (values) => {
            try {
                await addAdminUser(values).unwrap()
                dispatch(addSuccess("User successfully created"))
            } catch (e: any) {
                dispatch(addError(e.data.error.errors))
            }
        }}>{props =>
            <Form>
                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <TextInput label="Email" name="email" type="text" className="input input-bordered w-full max-w-xs"/>
                    </div>
                </div>
                <div className="mb-6">
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3>Venues</h3>
                            {venues.map(v => (
                                <div key={v.id} className="form-control">
                                    <CheckboxInput label={v.name} name={"venueIds"} value={v.id}/>
                                </div>
                            ))}
                        </div>
                        <div>
                            <h3>Events</h3>
                            {products.map(p => (
                                <div key={p.original.id} className="form-control">
                                    <CheckboxInput label={p.original.title} name={"productIds"} value={p.original.id}/>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
                <div className="mb-6">
                    <div className="mb-6">
                        <button className="btn btn-active" type="submit">Create User</button>
                    </div>
                </div>
            </Form>}
        </Formik>


}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout2 pageName={"Create User"}>
            {page}
        </AdminLayout2>
    )
}