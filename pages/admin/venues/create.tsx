import * as React from 'react';
import {ReactElement} from 'react';
import {Form, Formik} from "formik";
import {useAddVenueMutation} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {addError, addSuccess} from "../../../store/messages-slice";
import {TextInput} from "../../../components/forms/text-input";
import AdminLayout2 from "../../../components/layout/admin-layout2";
import {NextPageWithLayout} from "../../_app";

const Page: NextPageWithLayout = () => {

    const [addVenue ] = useAddVenueMutation();
    const dispatch = useAppDispatch();

    return <Formik initialValues={{
            name: '',
            capacity: 0,
            address: '',
            phone: ''
        }
        } onSubmit={async (values) => {
            try {
                await addVenue(values).unwrap()
                dispatch(addSuccess("Venue successfully created"))
            } catch (e: any) {
                dispatch(addError(e.data.error.errors))
            }
        }}>{props =>
        <Form>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Venue Name" name="name" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Address" name="address" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="City" name="city" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Province/State" name="province" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Postal Code/Zip" name="postalCode" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Country" name="country" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Phone" name="phone" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Capacity" name="capacity" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="mb-6">
                    <button className="btn btn-active" type="submit">Create Venue</button>
                </div>
            </div>
        </Form>}
        </Formik>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout2 pageName={"Create Venue"}>
            {page}
        </AdminLayout2>
    )
}