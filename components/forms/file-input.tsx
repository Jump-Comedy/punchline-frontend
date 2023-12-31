import React from 'react';
import {useFormikContext} from 'formik';

export const FileInput = ({label, ...props}: any) => {
    const formik = useFormikContext();
    return <>{label && <label className="label">
        <span className="label-text">{label}</span>
    </label>}<input type="file"
        {...props} onChange={(event) => {
            if (event.currentTarget.files !== null && event.currentTarget.files.length !== 0) {
                const file = (event.currentTarget.files as FileList)[0];
                formik.setFieldValue(props.name, file)
                if (props.onPostChange) {
                    props.onPostChange(file)
                }
            }
    }}/>

    </>
};
