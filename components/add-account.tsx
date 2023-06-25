import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useUpdateAccountMutation} from "../store/apiSlice";
import AccountFormFields2 from "./account-form-fields2";
import {FormModes} from "../models/models";
import * as React from "react";

type AddAccountProps = {
    onClose: () => void
    onComplete: () => void
}
export default function AddAccount(props: AddAccountProps) {
    const [updateAccount] = useUpdateAccountMutation()

    const createAccountHandler = async (values: any) => {
        try {
            await updateAccount({...values, params: {addUser: true}}).unwrap()
            props.onComplete()
            toast.success("Account successfully added", toastOptions)
        } catch (e: any) {
            toast.warning("Account could not be added", toastOptions)
        }
    }

    return <>

        <div className={`modal modal-open`}>
            <div className="modal-box">
                <h3 className="text-base font-semibold leading-6 text-gray-900"
                    id="modal-title">Add Account</h3>
                <AccountFormFields2 mode={FormModes.CREATE} onClose={props.onClose} onSubmit={createAccountHandler} initialValues={ {} } submitButtonText={"Create Account"}/>
            </div>
        </div>
        </>

}