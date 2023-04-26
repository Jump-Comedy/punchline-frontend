import React from 'react'
import CreatableSelect from 'react-select/creatable';
import {Participant} from "../models/models";
import {useGetParticipantsQuery} from "../store/apiSlice";

type DropdownMultipleComboboxProps = {
    defaultValues: Participant[]
    onChange: (val: any) => void
    onCreateOption: (val: any) => void
}
export function DropdownMultipleCombobox (props: DropdownMultipleComboboxProps) {
    const {data: options = []}= useGetParticipantsQuery()

    const getOptionLabel = (a: Participant | any): string => {
        return a.name ? a.name : a.label
    }
    const getOptionValue = (a: Participant): string => {
        return a.id
    }

    return (
        <CreatableSelect defaultValue={props.defaultValues}
                         isMulti={true}
                         getOptionLabel={getOptionLabel}
                         onCreateOption={props.onCreateOption}
                         onChange={props.onChange}
                         isValidNewOption={() => true}
                         getOptionValue={getOptionValue}
                         options={options}/>
    );
}
