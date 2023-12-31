import React, {useState} from "react";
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

    const [open, setOpen] = useState(false)

    return <div className={"bg-white border-2 p-4 rounded-xl"}>

        <div className={"flex justify-items-stretch h-fit"}>
            <div className={"pt-2"}>
                <FaAlignJustify/>
            </div>
            <div className={"grow"}>
                {!open && <button type={"button"} className={"px-4 w-full"} onClick={() => setOpen(o => !o)}>{open ? '' : formProps.values.title}</button>}
                {open && <><div className={"gap-x-2 flex items-center justify-end h-6"}>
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
                </div></>}
            </div>
        </div>

    </div>

}
