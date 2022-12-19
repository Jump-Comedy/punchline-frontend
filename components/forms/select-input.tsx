import React from 'react';
import {useField} from 'formik';

export const SelectInput = ({ label, textarea, options, defaultDisplay, optionDisplayField, optionValueField, ...props }: any) => {
    const [field] = useField(props);
    return <>{label && <label className="label">
        <span className="label-text">{label}</span>
    </label>}
        <select  {...field} {...props}>
        {defaultDisplay && <option>{defaultDisplay}</option>}
            {options.map((o: any) => <option key={o[optionValueField]}
                                                       value={o[optionValueField]}>{`${o[optionDisplayField]}`}</option>)}
        </select>
    </>
};