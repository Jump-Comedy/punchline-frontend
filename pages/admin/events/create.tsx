import * as React from 'react';
import {ReactElement, useEffect, useState} from 'react';
import {TextField} from "@mui/material";
import {DateTimePicker} from "@mui/x-date-pickers";
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import dayjs, {Dayjs} from 'dayjs';
import {
    useAddEventMutation,
    useGetCurrenciesQuery, useGetStoresQuery,
    useGetVenueArrangementsQuery
} from "../../../store/apiSlice";
import {Form, Formik} from "formik";
import {useAppDispatch} from "../../../store/store";
import {addError, addSuccess} from "../../../store/messages-slice";
import {TrashIcon} from "@heroicons/react/solid";
import {TextInput} from "../../../components/forms/text-input";
import {SelectInput} from "../../../components/forms/select-input";
import {FileInput} from "../../../components/forms/file-input";
import {useMedusa} from "../../../hooks/medusa";
import {NextPageWithLayout} from "../../_app";
import AdminLayout from "../../../components/layout/admin-layout";

interface CreateEventValues {
    venueArrangementId?: string;
    name?: string;
    description?: string;
    price?: number;
    currencyCode?: string;
    startDateTime: Dayjs[] | string[];
    thumbnail: any;
    serviceFeeValue: number
    status: string
    storeId: string
}

const Page: NextPageWithLayout = () => {

    const [addEvent] = useAddEventMutation();
    const dispatch = useAppDispatch();
    const {data: currencies = []} = useGetCurrenciesQuery()
    const {data: venueArrangements = []} = useGetVenueArrangementsQuery()
    const {data: stores = []} = useGetStoresQuery()
    const [ venueArrangementId, setVenueArrangementId ] = useState<string>();
    const [ storeId, setStoreId ] = useState<string>("");
    const [ currencyCode, setCurrencyCode ] = useState<string>();
    const [numVariants, setNumVariants] = useState(1);
    const {medusa} = useMedusa();

    useEffect(() => {
        if (venueArrangements.length !== 0) {
            setVenueArrangementId(venueArrangements[0]?.id)
        }
        if (currencies.length !== 0) {
            setCurrencyCode(currencies[0]?.code)
        }
        if (stores.length !== 0) {
            setStoreId(stores[0]?.id)
        }

    }, [venueArrangements, currencies, stores, venueArrangementId, currencyCode, storeId])

    return <Formik initialValues={{
            venueArrangementId,
            storeId,
            currencyCode: 'cad',
            title: '',
            description: '',
            price: 20,
            startDateTime: [dayjs()],
            thumbnail: '',
            serviceFeeValue: 0,
            startDateTimeString: [],
            status: "draft"
        }}
                onSubmit={async (values: CreateEventValues) => {
                    try {
                        const imageResult = await medusa.admin.uploads.create(values.thumbnail)
                        if (imageResult.uploads && imageResult.uploads.length !== 0) {
                            values.thumbnail = imageResult.uploads[0].url;
                        }
                        values.startDateTime = values.startDateTime.map(sdt => dayjs(sdt).format("MMM D, h:mm A"))
                        // @ts-ignore
                        await addEvent({...values, price: values.price * 100, serviceFeeValue: values.serviceFeeValue * 100}).unwrap()
                        dispatch(addSuccess("Event successfully created"))
                    } catch (e: any) {
                        dispatch(addError(e.data.error))
                    }
                }
                }>{props =>
            <Form>
                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <FileInput label="Featured Image" name="thumbnail" className="file-input file-input-bordered w-full max-w-xs"/>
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
                        <TextInput label="Event Title" name="title" type="text" className="input input-bordered w-full max-w-xs"/>
                    </div>
                </div>


                <div className="mb-6">
                    <div className="form-control">
                        <TextInput label="Description" name="description" textarea className="textarea textarea-bordered h-24"/>
                    </div>
                </div>

                <div className="mb-6">
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                            Price
                        </label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <TextInput name="price" type="text"  className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center">
                                <SelectInput
                                             className="focus:ring-indigo-500 focus:border-indigo-500 h-full py-0 pl-2 pr-7 border-transparent bg-transparent text-gray-500 sm:text-sm rounded-md"
                                             name="currencyCode" optionDisplayField="name" optionValueField="code"
                                             defaultDisplay="Choose currency" options={currencies}/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-6">
                    <div className="form-control w-full max-w-xs">
                        <TextInput label="Service Fee per Ticket" name="serviceFeeValue" type="text" className="input input-bordered w-full max-w-xs"/>
                    </div>
                </div>
                {[...Array(numVariants)].map((elem, i) => (
                    <div key={i} className="mb-6">

                        <label htmlFor={`startDateTime[${i}]`} className="block text-sm font-medium text-gray-700">
                            Event Date
                        </label>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker
                                value={props.values.startDateTime[i]}
                                onChange={(value) => props.setFieldValue(`startDateTime[${i}]`, value)}
                                renderInput={(params) => <TextField {...params} type={"text"} name={`startDateTime[${i}]`}
                                />}
                            />
                        </LocalizationProvider>

                        {i !== 0 && <a className="align-middle inline-block" href="#" onClick={(e) => {e.preventDefault(); props.values.startDateTime.splice(i, 1); setNumVariants((e)=> e-1)}}>
                        <TrashIcon className="h-5 w-5" aria-hidden="true" />
                        </a>}
                    </div>
                ))}
                <div className={"mb-6"}>
                    <a href={"#"} onClick={(e) => {e.preventDefault(); (props.values.startDateTime as Dayjs[]).push(dayjs()); setNumVariants(e => e+1)}}>Add Showtime</a>
                </div>
                <div className="mb-6">
                    <button className="btn btn-active" type="submit">Create Event</button>
                </div>
            </Form>}
        </Formik>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Create Event"}>
            {page}
        </AdminLayout>
    )
}