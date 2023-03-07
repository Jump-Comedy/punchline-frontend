import {SelectInput} from "./select-input";
import {TextInput} from "./text-input";
import {TrashIcon} from "@heroicons/react/solid";
import * as React from "react";
import {useGetCurrenciesQuery, useGetStoresQuery, useGetVenueArrangementsQuery} from "../../store/apiSlice";
import {useEffect, useState} from "react";
import {FileInput} from "./file-input";
import {Form, Formik} from "formik";
import {isDisplayShowtime, toShowtime} from "../../utils/date";
import {DropdownMultipleCombobox} from "../participant-picker";
import {Participant} from "../../models/models";

type EventFormFieldsProps = {
    onSubmit: (a: EventValues) => void
    initialValues: EventValues
    submitButtonText: string
}

export type Show = {
    startDateTime: string
    title: string
    price: number
    currencyCode: string
    variantId: string
    participants: Participant[]
}
export type EventValues = {
    venueArrangementId?: string;
    title: string;
    description?: string;
    shows: Show[]
    thumbnail: any;
    serviceFeeValue: number
    status: string
    storeId: string
}
const emptyShow: Show = {
    startDateTime: '', title: '',
    price: 0,
    currencyCode: "",
    variantId: "",
    participants: []
};

export const multiplyAmountsBy100 = (values: EventValues): EventValues => {
    const newValues = {...values}
    newValues.shows = values.shows.map(s => ( {...s, price: s.price*100} ))
    newValues.serviceFeeValue = values.serviceFeeValue*100
    return newValues
}

export function EventFormFields({onSubmit, initialValues, submitButtonText}: EventFormFieldsProps) {
    const {data: currencies = []} = useGetCurrenciesQuery()
    const {data: venueArrangements = []} = useGetVenueArrangementsQuery()
    const {data: stores = []} = useGetStoresQuery()

    const [venueArrangementId, setVenueArrangementId] = useState<string>();
    const [storeId, setStoreId] = useState<string>("");
    const [numVariants, setNumVariants] = useState(initialValues.shows.length);

    useEffect(() => {
        if (venueArrangements.length !== 0 && !initialValues.venueArrangementId) {
            setVenueArrangementId(venueArrangements[0]?.id)
        }
        if (stores.length !== 0 && !initialValues.storeId) {
            setStoreId(stores[0]?.id)
        }

    }, [venueArrangements, currencies, stores, venueArrangementId, storeId])

    const dateTimeChanged = (value: string, index: number) => {
        const v = initialValues.shows[index].title.trim()
        if (v === "" || isDisplayShowtime(v)) {
            initialValues.shows[index].title = toShowtime(value)
        }
        initialValues.shows[index].startDateTime = value
    }

    return <Formik initialValues={initialValues} onSubmit={onSubmit}>{props =>
        <Form>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <FileInput label="Featured Image" name="thumbnail"
                               className="file-input file-input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label={"Status"} name={"status"} options={["published", "draft"]}/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label="Select a Store" className="select select-bordered"
                                 name="storeId" optionDisplayField="name"
                                 optionValueField="id" defaultDisplay="Choose a Store"
                                 options={stores}/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label="Select a Venue" className="select select-bordered"
                                 name="venueArrangementId" optionDisplayField="name"
                                 optionValueField="id" defaultDisplay="Choose a venue"
                                 options={venueArrangements}/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Event Title" name="title" type="text"
                               className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>


            <div className="mb-6">
                <div className="form-control">
                    <TextInput label="Description" name="description" textarea
                               className="textarea textarea-bordered h-24"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Service Fee per Ticket" name="serviceFeeValue" type="text"
                               className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className={"mb-6"}>
                <a className={"btn btn-primary"} href={"#"} onClick={(e) => {
                    e.preventDefault();
                    props.values.shows.unshift(emptyShow);
                    setNumVariants(e => e + 1)
                }}>Add Showtime</a>
            </div>
            {[...Array(numVariants)].map((elem, i) => (
                <div key={i} className={"bg-blue-400 mb-6 p-6"}>
                    <div key={i} className="mb-6">
                        <h2>Show {numVariants - i}</h2>
                        <div className="mb-6">
                            <div className="form-control w-full max-w-xs">
                                <TextInput onChange={(e: any) => dateTimeChanged(e.target.value, i)} label={`Show ${numVariants - i} Time`} name={`shows[${i}].startDateTime`} type="datetime-local"
                                           className="input input-bordered w-full max-w-xs"/>
                            </div>
                        </div>
                        <div className="mb-6">
                            <div className="form-control w-full max-w-xs">
                                <TextInput label={`Show ${i + 1} Title (this is optional and used to display additional info about each show)`} name={`shows[${i}].title`} type="text"
                                           className="input input-bordered w-full max-w-xs"/>
                            </div>
                        </div>
                        <div className="mb-6">
                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                                    Price
                                </label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <TextInput name={`shows[${i}].price`} type="text"
                                               className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                                    />
                                    <div className="absolute inset-y-0 right-0 flex items-center">
                                        <SelectInput
                                            className="focus:ring-indigo-500 focus:border-indigo-500 h-full py-0 pl-2 pr-7 border-transparent bg-transparent text-gray-500 sm:text-sm rounded-md"
                                            name={`shows[${i}].currencyCode`} optionDisplayField="name"
                                            optionValueField="code"
                                            defaultDisplay="Choose currency" options={currencies}/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={"mb-6"}>
                            <div className={"block text-sm font-medium text-gray-700 mb-1"}>Comics</div>
                            <DropdownMultipleCombobox onChange={(val: any) => { props.values.shows[i].participants = val}} defaultValues={props.values.shows[i].participants}/>
                        </div>
                        {i !== 0 && <a className="align-middle inline-block" href="#" onClick={(e) => {
                            e.preventDefault();
                            props.values.shows.splice(i, 1);
                            setNumVariants((e) => e - 1)
                        }}>
                            <TrashIcon className="h-5 w-5" aria-hidden="true"/>
                        </a>}
                    </div>
                </div>
            ))}
            <div className="mb-6">
                <button className="btn btn-active" type="submit">{submitButtonText}</button>
            </div>
        </Form>}</Formik>
}