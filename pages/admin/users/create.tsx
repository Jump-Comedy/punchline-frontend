import {Form, Formik} from "formik";
import {addError, addSuccess} from "../../../store/messages-slice";
import {TextInput} from "../../../components/forms/text-input";
import AdminLayout from "../../../components/layout/admin-layout";
import * as React from "react";
import {useAddAdminUserMutation} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";

export default function CreateUser() {
    const dispatch = useAppDispatch()
    const [addAdminUser] = useAddAdminUserMutation();

    return <AdminLayout pageName={"Create User"}>
        <Formik initialValues={{
            email: '',
        }
        } onSubmit={async (values) => {
            try {
                console.log("values are ", values)
                await addAdminUser(values).unwrap()
                dispatch(addSuccess("User successfully created"))
            } catch (e: any) {
                console.log("e is ", e)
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
                    <div className="mb-6">
                        <button className="btn btn-active" type="submit">Create User</button>
                    </div>
                </div>
            </Form>}
        </Formik>
    </AdminLayout>


}