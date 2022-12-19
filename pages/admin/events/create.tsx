import * as React from 'react';
import {useEffect, useState} from 'react';
import {TextField} from "@mui/material";
import {DateTimePicker} from "@mui/x-date-pickers";
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
// @ts-ignore
import dayjs, {Dayjs} from 'dayjs';
import AdminLayout from "../../../components/layout/admin-layout";
import {
    useAddEventMutation,
    useGetCurrenciesQuery,
    useGetVenueArrangementsQuery, useLazyGetProductQuery
} from "../../../store/apiSlice";
import {Form, Formik} from "formik";
import {useAppDispatch} from "../../../store/store";
import {addMessages} from "../../../store/messages-slice";
import Medusa from "@medusajs/medusa-js";
import {TrashIcon} from "@heroicons/react/solid";

const medusa = new Medusa({
    baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BASE_URL as string,
    maxRetries: 3,
    apiKey: "mytoken"
});
interface CreateEventValues {
    venueArrangementId?: string;
    name?: string;
    description?: string;
    price?: number;
    currencyCode?: string;
    dateTime?: Dayjs[];
    thumbnail: any;
    serviceFeeValue: number
}

export default function CreateEvent() {

    const [addEvent] = useAddEventMutation();
    const dispatch = useAppDispatch();
    const {data: currencies = []} = useGetCurrenciesQuery()
    const {data: venueArrangements = []} = useGetVenueArrangementsQuery()
    const [ venueArrangementId, setVenueArrangementId ] = useState<string>();
    const [ currencyCode, setCurrencyCode ] = useState<string>();
    const [numVariants, setNumVariants] = useState(1);

    useEffect(() => {
        if (venueArrangements.length !== 0) {
            setVenueArrangementId(venueArrangements[0]?.id)
        }
        if (currencies.length !== 0) {
            setCurrencyCode(currencies[0]?.code)
        }
    }, [venueArrangements, currencies, venueArrangementId, currencyCode])

    return <AdminLayout>
        <Formik initialValues={{
            venueArrangementId,
            currencyCode: 'cad',
            name: '',
            description: '',
            price: 20,
            dateTime: [dayjs()],
            thumbnail: '',
            serviceFeeValue: 0
        }}
                onSubmit={async (values: CreateEventValues) => {
                    try {
                        const imageResult = await medusa.admin.uploads.create(values.thumbnail)
                        if (imageResult.uploads && imageResult.uploads.length !== 0) {
                            values.thumbnail = imageResult.uploads[0].url;
                        }
                        await addEvent(values).unwrap()
                        dispatch(addMessages(["Event successfully created"]))
                    } catch (e: any) {
                        dispatch(addMessages(e.data.error.errors))
                    }
                }
                }>{props =>
            <Form>
                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <label className="label">
                            <span className="label-text">Featured Image</span>
                        </label>
                        <input type="file" className="file-input file-input-bordered w-full max-w-xs" id="thumbnail"
                               name={"thumbnail"} onChange={(event) => {
                            // @ts-ignore
                            props.setFieldValue("thumbnail", event.currentTarget.files[0]);
                        }}/>
                    </div>
                </div>

                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <label className="label">
                            <span className="label-text">Select a Venue</span>
                        </label>
                        <select name="venueArrangementId" className="select select-bordered"
                                value={props.values.venueArrangementId}
                                onBlur={props.handleBlur}
                                onChange={props.handleChange}>
                            <option>Choose a venue</option>
                            {venueArrangements.map((v: any) => <option key={v.id}
                                                                       value={v.id}>{`${v.name}`}</option>)}
                        </select>
                    </div>
                </div>

                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <label className="label">
                            <span className="label-text">Event Title</span>
                        </label>
                        <input onChange={props.handleChange}
                               onBlur={props.handleBlur}
                               value={props.values.name}
                               type="text" name="name" placeholder=""
                               className="input input-bordered w-full max-w-xs"/>
                    </div>
                </div>


                <div className="mb-6">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Description</span>
                        </label>
                        <textarea name="description" className="textarea textarea-bordered h-24" placeholder=""
                                  onChange={props.handleChange}
                                  onBlur={props.handleBlur}
                                  value={props.values.description}></textarea>
                    </div>
                </div>

                <div className="mb-6">
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                            Price
                        </label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <input
                                type="text"
                                name="price"
                                id="price"
                                onChange={props.handleChange}
                                onBlur={props.handleBlur}
                                value={props.values.price}
                                className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                                placeholder="0.00"
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center">
                                <label htmlFor="currencyCode" className="sr-only">
                                    Currency
                                </label>
                                <select
                                    onChange={props.handleChange}
                                    onBlur={props.handleBlur}
                                    value={props.values.currencyCode}
                                    id="currencyCode"
                                    name="currencyCode"
                                    className="focus:ring-indigo-500 focus:border-indigo-500 h-full py-0 pl-2 pr-7 border-transparent bg-transparent text-gray-500 sm:text-sm rounded-md"
                                >
                                    <option>Choose currency</option>
                                    {currencies.map((v: any) => <option key={v.code} value={v.code}>{`${v.name}`}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <label className="label">
                            <span className="label-text">Service Fee per Ticket</span>
                        </label>
                        <input onChange={props.handleChange}
                               onBlur={props.handleBlur}
                               value={props.values.serviceFeeValue}
                               type="text" name="serviceFeeValue" placeholder=""
                               className="input input-bordered w-full max-w-xs"/>
                    </div>
                </div>
                {[...Array(numVariants)].map((elem, i) => (
                    <div className="mb-6">

                        <label htmlFor={`dateTime[${i}]`} className="block text-sm font-medium text-gray-700">
                            Event Date
                        </label>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker
                                value={props.values.dateTime[i]}
                                onChange={(value) => props.setFieldValue(`dateTime[${i}]`, value)}
                                renderInput={(params) => <TextField {...params} type={"text"} name={`dateTime[${i}]`}
                                />}
                            />
                        </LocalizationProvider>

                        {i !== 0 && <a className="align-middle inline-block" href="#" onClick={(e) => {e.preventDefault(); props.values.dateTime.splice(i, 1); setNumVariants((e)=> e-1)}}>
                        <TrashIcon className="h-5 w-5" aria-hidden="true" />
                        </a>}
                    </div>
                ))}
                <div className={"mb-6"}>
                    <a href={"#"} onClick={(e) => {e.preventDefault(); props.values.dateTime.push(dayjs()); setNumVariants(e => e+1)}}>Add Row</a>
                </div>
                <div className="mb-6">
                    <button
                        type="submit"
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Create Event
                    </button>
                </div>
            </Form>}
        </Formik>
    </AdminLayout>
}

