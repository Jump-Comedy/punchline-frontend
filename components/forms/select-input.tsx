import React from 'react';
import {useField} from 'formik';

export const SelectInput = ({ label, textarea, options, defaultDisplay, defaultDisplayValue, optionDisplayField, optionValueField, ...props }: any) => {
    const [field] = useField(props);
    return <>
        <div>
            {label && <label htmlFor={props.name} className="block text-sm font-medium text-gray-700">
                {label}
            </label>}
            <select
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                {...field} {...props}>
                {defaultDisplay && <option value={defaultDisplayValue ? defaultDisplayValue : ''}>{defaultDisplay}</option>}
                {options.map((o: any) => <option key={optionValueField ? o[optionValueField] : o}
                                                 value={optionValueField ? o[optionValueField] : o}>
                    {optionDisplayField && typeof optionDisplayField === "string" && o[optionDisplayField]}
                    {optionDisplayField && typeof optionDisplayField === "function" && optionDisplayField(o)}
                    {!optionDisplayField && o}
                </option>)}
            </select>
        </div>
    </>
};