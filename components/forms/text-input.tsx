import React from 'react';
import {useField} from 'formik';

export const TextInput = ({label, textarea, ...props}: any) => {
    const [field] = useField(props);
    return <>
        {!textarea && <label className="form-control">
            {label && <div className="label">
            <span className="label-text">{label}</span>
        </div>}
        <div>
            <input
                className={`${props.additionalClassNames ? props.additionalClassNames : ''} w-full input input-bordered`}
                {...props}
                {...field}
            />
        </div>
    </label>}
        {textarea && <label className="form-control">
            <div className="label">
                <span className="label-text">{label}</span>
            </div>
                <textarea rows="6"
                          {...props}
                          {...field}
                          className={`${props.additionalClassNames ? props.additionalClassNames : ''} textarea textarea-bordered`}></textarea>
        </label>}
    </>
}


