import {Form, Formik} from "formik";
import {TextInput} from "./text-input";
import * as React from "react";
import {
    useGetCitiesQuery,
    useGetCountriesQuery,
    useGetProvincesQuery,
    useGetTimezonesQuery
} from "../../store/apiSlice";
import {SelectInput} from "./select-input";
import Image from "next/image";
import {FileInput} from "./file-input";
import {makeSlugUrl} from "../../utils/slug";

export type VenueValues = {
    id?: string,
    name: string,
    capacity: number,
    address: string,
    province: string,
    postalCode: string
    city: string,
    country: string
    phone: string,
    slug: string
    timezone: string
    instagramProfile: string
    twitterProfile: string
    tiktokProfile: string
    thumbnail: string
    ticketStrategy: string
    lat: number
    lon: number
}
type VenueFormFieldsProps = {
    onSubmit: (a: VenueValues) => void
    initialValues: VenueValues
    submitButtonText: string
}

export function VenueFormFields({onSubmit, initialValues, submitButtonText}: VenueFormFieldsProps) {

    const {data: countries} = useGetCountriesQuery()
    const {data: provinces} = useGetProvincesQuery()
    const {data: timezones} = useGetTimezonesQuery()
    const {data: cities } = useGetCitiesQuery()

    if (!countries || !provinces || !timezones || !cities) return <>Loading...</>
    return <Formik initialValues={initialValues} onSubmit={onSubmit}>{props =>
        <Form><div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 max-w-lg">
            {props.values.thumbnail && <div className="mb-6">
                <Image src={props.values.thumbnail} alt={props.values.name} width={50} height={50}/>
            </div>}
                    <FileInput name="thumbnail"
                               className="file-input file-input-bordered w-full max-w-xs"/>
                    <TextInput label="Venue Name" name="name" type="text"/>
                    <SelectInput
                        label={"Allow Groups?"}
                        name={`ticketStrategy`} optionDisplayField="name"
                        optionValueField="id"
                        options={[
                            {id: null, name: "Disable Ticket Grouping"},
                        {id: "allow-groups", name: "Enable Ticket Grouping"}

                    ]}/>
                    <TextInput label={`Your page: ${makeSlugUrl(props.values.slug)}`} name="slug" type="text"/>

                    <TextInput label="Address" name="address" type="text" className="input input-bordered w-full max-w-xs"/>

                    <SelectInput
                        label={"City"}
                        name={`city`} optionDisplayField="name"
                        optionValueField="id"
                        defaultDisplay="Choose city" options={cities}/>
                    <SelectInput
                        label={"Province/State"}
                        name={`province`} optionDisplayField="name"
                        optionValueField="abbreviation"
                        defaultDisplay="Choose province/state" options={provinces}/>
                    <TextInput label="Postal Code/Zip" name="postalCode" type="text"/>
                    <SelectInput
                        label={"Country"}
                        name={`country`} optionDisplayField="name"
                        optionValueField="abbreviation"
                        defaultDisplay="Choose country" options={countries}/>
                    <SelectInput
                        label={"Timezone"}
                        name={`timezone`}
                        defaultDisplay="Choose Timezone" options={timezones}/>

                    <TextInput label="Phone" name="phone" type="text"/>

                    <TextInput label="Capacity" name="capacity" type="text"/>
                    <TextInput label="Latitude" name="lat" type="text"/>
                    <TextInput label="Longitude" name="lon" type="text"/>

                    <TextInput label="Twitter Username (without @)" name="twitterProfile" type="text" />
                    <TextInput label="TikTok Username (without @)" name="tiktokProfile" type="text" />
            <div className="mb-6">
                <div className="mb-6">
                    <button className="btn btn-active" type="submit">{submitButtonText}</button>
                </div>
            </div>
        </div></Form>}
    </Formik>
}