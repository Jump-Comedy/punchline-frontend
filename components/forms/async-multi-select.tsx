import React from 'react';

import AsyncSelect from 'react-select/async';

type AsyncMultiSelectProps = {
    getValues: (query: string) => Promise<any[]>
    label: string,
    getOptionLabel: (v: any) => string
    getOptionValue: (v: any) => string
}
export function AsyncMultiSelect({getValues, label, getOptionLabel, getOptionValue}: AsyncMultiSelectProps) {

    return <div className={"form-control"}>
        <div className={"label"}><span className={"label-text"}>{label}</span></div>
        <AsyncSelect
        isMulti
        cacheOptions
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        defaultOptions
        loadOptions={getValues}
    />
    </div>
}
