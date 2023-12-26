"use client"
import React, {useEffect, useState} from "react";
import {SketchPicker} from "react-color";
import {useFormikContext} from "formik";

export default function ColorPicker({label, ...props}: any) {
    const formik = useFormikContext();
    const [hex, setHex] = useState<string>()
    useEffect(() => {
        if (!formik) return
        const value = (formik.values as any)[`${props.name}`]
        if (value) {
            formik.setFieldValue(props.name, value)
            setHex(value)
        } else {
            setHex('#ffffff')
        }
        formik.setFieldValue(props.name, hex)
    }, [formik, props])
    if (!hex) return <div>Loading...</div>
    return <>{label && <label className="block text-sm font-medium leading-6 text-gray-900">{label}
    </label>}
        <SketchPicker color={hex}  onChange={(color => {
            formik.setFieldValue(props.name, color.hex)
            setHex(color.hex)
        })} />
       </>
}
