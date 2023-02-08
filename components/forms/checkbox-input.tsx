import React from 'react';
import {useField} from 'formik';

export const CheckboxInput = ({label, ...props}: any) => {
    const [field] = useField(props);
    return <>{label && <label className="label cursor-pointer">
        <span className="label-text">{label}</span>
        <input className={"checkbox"} type={"checkbox"} {...field} {...props}/>
    </label>}

    </>
};
