"use client"
import React, {useEffect, useState} from "react";
import {SketchPicker} from "react-color";
import {useFormikContext} from "formik";

export default function ColorPicker({label, ...props}: any) {
    const formik = useFormikContext();
    const [initialized, setInitialized] = useState(false)
    useEffect(() => {
        if (!formik || !initialized) return
        setInitialized(true)
        const value = (formik.values as any)[`${props.name}`]
        if (value) {
            formik.setFieldValue(props.name, value)
        } else {
            formik.setFieldValue(props.name, "#ffffff")
        }
    }, [initialized, formik, props])
    if (!formik || !(formik.values as any)[props.name]) return <div>Loading...</div>
    return <>{label && <label className="block text-sm font-medium leading-6 text-gray-900">{label}
    </label>}
        <SketchPicker color={(formik.values as any)[props.name]}  onChange={(color => {
            formik.setFieldValue(props.name, color.hex)
        })} />
       </>
}
