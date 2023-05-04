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
        <Form>
            {props.values.thumbnail && <div className="mb-6">
                <Image src={props.values.thumbnail} alt={props.values.name} width={50} height={50}/>
            </div>}
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <FileInput label="Picture" name="thumbnail"
                               className="file-input file-input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Venue Name" name="name" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <SelectInput
                        label={"Allow Groups?"}
                        className="select select-bordered"
                        name={`ticketStrategy`} optionDisplayField="name"
                        optionValueField="id"
                        options={[
                            {id: null, name: "Disable Ticket Grouping"},
                        {id: "allow-groups", name: "Enable Ticket Grouping"}

                    ]}/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label={`Your page: ${makeSlugUrl(props.values.slug)}`} name="slug" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Address" name="address" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <SelectInput
                        label={"City"}
                        className="select select-bordered"
                        name={`city`} optionDisplayField="name"
                        optionValueField="id"
                        defaultDisplay="Choose city" options={cities}/>
                </div>
            </div>
            <div className={"mb-6"}>
                <div className="form-control w-full max-w-xs">
                    <SelectInput
                        label={"Province/State"}
                        className="select select-bordered"
                        name={`province`} optionDisplayField="name"
                        optionValueField="abbreviation"
                        defaultDisplay="Choose province/state" options={provinces}/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Postal Code/Zip" name="postalCode" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className={"mb-6"}>
                <div className="form-control w-full max-w-xs">
                    <SelectInput
                        label={"Country"}
                        className="select select-bordered"
                        name={`country`} optionDisplayField="name"
                        optionValueField="abbreviation"
                        defaultDisplay="Choose country" options={countries}/>
                </div>
            </div>
            <div className={"mb-6"}>
                <div className="form-control w-full max-w-xs">
                    <SelectInput
                        label={"Timezone"}
                        className="select select-bordered"
                        name={`timezone`}
                        defaultDisplay="Choose Timezone" options={timezones}/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Phone" name="phone" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Capacity" name="capacity" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Instagram Username (without @)" name="instagramProfile" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Twitter Username (without @)" name="twitterProfile" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="TikTok Username (without @)" name="tiktokProfile" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="mb-6">
                    <button className="btn btn-active" type="submit">{submitButtonText}</button>
                </div>
            </div>
        </Form>}
    </Formik>
}