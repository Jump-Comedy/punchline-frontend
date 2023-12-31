import React from "react";
import {FaAlignJustify, FaSave, FaTrash} from "react-icons/fa";
import Toggle from "./toggle";
import {FormikProps} from "formik";

type ItemContainerProps = {
    formProps: FormikProps<any>
    children: React.ReactNode
    onDelete: () => void
    onToggle?: () => void
}
export default function ItemContainer({onToggle, onDelete, children, formProps}: ItemContainerProps) {

    return <div className={"bg-white border-2 p-4 rounded-xl"}>

        <div className={"flex justify-items-stretch h-fit"}>
            <div>
                <FaAlignJustify/>
            </div>
            <div className={"grow"}>
                <div className={"gap-x-2 flex items-center justify-end h-6"}>
                    <div>
                        <FaSave className={"hover:cursor-pointer"} onClick={ async () => {
                            await formProps.submitForm()
                        }}/>
                    </div>
                    {onToggle && <div><Toggle enabled={formProps.values.enabled} onClick={onToggle}/></div>}
                    <div><button type={"button"} onClick={onDelete}><FaTrash/></button></div>
                </div>
                <div className={"flex flex-col gap-4"}>
                    {children}
                </div>
            </div>
        </div>

    </div>

}
