import React from 'react';
import {useField} from 'formik';

export const CheckboxInput = ({label, ...props}: any) => {
    const [field] = useField(props);
    return <>{label && <label className="label cursor-pointer">
        <input className={"checkbox"} type={"checkbox"} {...field} {...props}/> <span className="label-text pl-2">{label}</span>

    </label>}

    </>
};
