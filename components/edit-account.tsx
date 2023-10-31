import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useGetAccountQuery, useUpdateAccountV2Mutation} from "../store/apiSlice";
import AccountFormFields2 from "./account-form-fields2";
import {FormModes} from "../models/models";
import * as React from "react";

type EditAccountProps = {
    accountId: string
    onClose: () => void
    onComplete: () => void
}
export default function EditAccount(props: EditAccountProps) {
    const [updateAccount] = useUpdateAccountV2Mutation()
    const {data: account} = useGetAccountQuery(props.accountId);

    const saveAccountHandler = async (values: any) => {
        try {
            await updateAccount({...values, accountId: props.accountId}).unwrap()
            props.onComplete()
            toast.success("Account successfully updated", toastOptions)
        } catch (e: any) {
            console.log("ex is ", JSON.stringify(e, null, 2))
            toast.warning(e.data.error[0], toastOptions)
        }
    }
    if (!account) return <div>Loading...</div>
    return <>
        <ToastContainer/>
        <div className={`modal modal-open`}>
            <div className="modal-box">
                <h3 className="text-base font-semibold leading-6 text-gray-900"
                    id="modal-title">Edit Account</h3>
                <AccountFormFields2 mode={FormModes.UPDATE} onClose={props.onClose} onSubmit={saveAccountHandler} initialValues={account} submitButtonText={"Update Account"}/>
            </div>
        </div>
    </>

}