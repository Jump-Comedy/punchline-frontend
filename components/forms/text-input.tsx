import React from 'react';
import {useField} from 'formik';

export const TextInput = ({label, textarea, ...props}: any) => {
    const [field] = useField(props);
    return <>{label && <label className="label">
                <span className="label-text">{label}</span>
            </label>}
        {textarea && <textarea {...field} {...props}/>}
        {!textarea && <input {...field} {...props}/>}
    </>
};