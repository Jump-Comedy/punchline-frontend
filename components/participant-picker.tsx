import React from 'react'
import CreatableSelect from 'react-select/creatable';
import {Participant} from "../models/models";
import {ActionMeta} from "react-select";

type DropdownMultipleComboboxProps = {
    defaultValues: Participant[]
    // reason for any: https://stackoverflow.com/questions/53412934/disable-allowing-assigning-readonly-types-to-non-readonly-types
    onChange: (val: any, actionMeta: ActionMeta<Participant>) => void
    onCreateOption?: (val: any) => void
    participants: Participant[]
}
export function DropdownMultipleCombobox (props: DropdownMultipleComboboxProps) {

    const getOptionLabel = (a: Participant | any): string => {
        return a.name ? a.name : a.label
    }
    const getOptionValue = (a: Participant): string => {
        return a.id
    }

    return (
        <CreatableSelect defaultValue={props.defaultValues}
                         isMulti={true}
                         classNames={{
                             control: (state) =>
                                 "h-12"
                         }}
                         getOptionLabel={getOptionLabel}
                         onCreateOption={props.onCreateOption}
                         onChange={props.onChange}
                         isValidNewOption={() => true}
                         getOptionValue={getOptionValue}
                         options={props.participants}/>
    );
}
