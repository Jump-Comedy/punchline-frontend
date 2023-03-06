import React from 'react'
import CreatableSelect from 'react-select/creatable';
import {Participant} from "../models/models";
import {useGetParticipantsQuery} from "../store/apiSlice";

type DropdownMultipleComboboxProps = {
    defaultValues: Participant[]
    onChange: (val: any) => void
}
export function DropdownMultipleCombobox (props: DropdownMultipleComboboxProps) {
    const {data: options = []}= useGetParticipantsQuery()

    const getOptionLabel = (a: Participant): string => {
        return a.name
    }
    const getOptionValue = (a: Participant): string => {
        return a.id
    }
    return (
        <CreatableSelect defaultValue={props.defaultValues} isMulti={true}
                         getOptionLabel={getOptionLabel}
                         onChange={props.onChange}
                         getOptionValue={getOptionValue}
                         options={options}/>
    );
}
