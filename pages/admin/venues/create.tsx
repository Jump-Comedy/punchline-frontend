import * as React from 'react';
import AdminLayout from "../../../components/layout/admin-layout";
import {Form, Formik, useFormik} from "formik";
import {useAddVenueMutation} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {addError, addSuccess} from "../../../store/messages-slice";

type AddVenueValues = {
    name: string;
    capacity: number
}
export default function Create(props: any) {

    const [addVenue ] = useAddVenueMutation();
    const dispatch = useAppDispatch();

    return <AdminLayout>
        <Formik initialValues={{
            name: '',
            capacity: 0
        }
        } onSubmit={async (values) => {
            try {
                await addVenue(values).unwrap()
                dispatch(addSuccess("Venue successfully created"))
            } catch (e: any) {
                console.log("e is ", e)
                dispatch(addError(e.data.error.errors))
            }
        }}>{props =>
        <Form>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <label className="label">
                        <span className="label-text">Venue Name</span>
                    </label>
                    <input onChange={props.handleChange}
                           onBlur={props.handleBlur}
                           value={props.values.name}
                           type="text" name="name" placeholder=""
                           className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <label className="label">
                        <span className="label-text">Capacity</span>
                    </label>
                    <input onChange={props.handleChange}
                           onBlur={props.handleBlur}
                           value={props.values.capacity}
                           type="text" name="name" placeholder=""
                           className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <button
                    type="submit"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                    Create Venue
                </button>
            </div>
        </Form>}
        </Formik>
    </AdminLayout>
}