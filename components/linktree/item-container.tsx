import React, {useState} from "react";
import {FaArrowDown, FaArrowUp, FaMinus, FaPlus, FaSave, FaTrash} from "react-icons/fa";
import Toggle from "./toggle";
import {FormikProps} from "formik";

type ItemContainerProps = {
    formProps: FormikProps<any>
    children: React.ReactNode
    onDelete: () => void
    onToggle?: () => void
    onMoveUp?: () => void
    onMoveDown?: () => void
    openByDefault?: boolean
}
export default function ItemContainer({openByDefault, onToggle, onDelete, children, formProps, onMoveUp, onMoveDown}: ItemContainerProps) {

    const [open, setOpen] = useState(!!openByDefault)

    return <div className={"bg-white border-2 p-4 rounded-xl"}>

        <div className={"flex justify-items-stretch h-fit"}>
            <div className={"pt-2 flex flex-col gap-y-2"}>
                {onMoveUp && <FaArrowUp className={"text-gray-500 hover:cursor-pointer"} onClick={() => onMoveUp()}/>}
                {onMoveDown && <FaArrowDown className={"text-gray-500 hover:cursor-pointer"} onClick={() => onMoveDown()}/>}
            </div>
            <div className={"grow"}>
                <button type={"button"} className={"px-4 w-full flex items-center pt-2"} onClick={() => setOpen(o => !o)}>
                    {open ? <div><FaMinus className={"text-gray-500"}/></div> :
                        <div className={"flex gap-2"}>
                            <div className={"pt-2"}><FaPlus className={"text-gray-500"}/></div>
                            <div> {formProps.values.title}</div>
                        </div>}
                </button>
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
