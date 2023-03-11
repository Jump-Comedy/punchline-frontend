import {Form, Formik} from "formik";
import {TextInput} from "./text-input";
import * as React from "react";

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
}
type VenueFormFieldsProps = {
    onSubmit: (a: VenueValues) => void
    initialValues: VenueValues
    submitButtonText: string
}

export function VenueFormFields({onSubmit, initialValues, submitButtonText}: VenueFormFieldsProps) {
    return <Formik initialValues={initialValues} onSubmit={onSubmit}>{props =>
        <Form>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Venue Name" name="name" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="URL Suffix" name="slug" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Address" name="address" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="City" name="city" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Province/State" name="province" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Postal Code/Zip" name="postalCode" type="text" className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Country" name="country" type="text" className="input input-bordered w-full max-w-xs"/>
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
                <div className="mb-6">
                    <button className="btn btn-active" type="submit">{submitButtonText}</button>
                </div>
            </div>
        </Form>}
    </Formik>
}