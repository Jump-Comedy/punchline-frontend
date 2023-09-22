import React from 'react';
import {useField} from 'formik';

export const TextInput = ({label, textarea, ...props}: any) => {
    const [field] = useField(props);
    return <div className="col-span-full">
        {!textarea && <div className="sm:col-span-4">
        <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
            {label}
        </label>
        <div>
            <input
                className={`${props.additionalClassNames ? props.additionalClassNames : ''} pl-2 block w-full border rounded-md py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6`}
                {...props}
                {...field}
            />
        </div>
    </div>}
        {textarea && <div className="col-span-full">
            <label htmlFor="about" className="block text-sm font-medium leading-6 text-gray-900">{label}</label>
            <div className="mt-2">
                <textarea rows="6"
                          {...props}
                          {...field}
                          className={`${props.additionalClassNames ? props.additionalClassNames : ''} block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6`}></textarea>
            </div>
        </div>}
    </div>
}


