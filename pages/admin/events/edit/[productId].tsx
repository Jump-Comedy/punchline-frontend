import * as React from 'react';
import {ReactElement, useEffect, useState} from 'react';
import {TextField} from "@mui/material";
import {DateTimePicker} from "@mui/x-date-pickers";
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import {
    useGetCurrenciesQuery, useGetStoresQuery,
    useGetVenueArrangementsQuery, useLazyGetProductQuery, useUpdateEventMutation
} from "../../../../store/apiSlice";
import {Form, Formik} from "formik";
import {useAppDispatch} from "../../../../store/store";
import {addError, addSuccess} from "../../../../store/messages-slice";
import {TrashIcon} from "@heroicons/react/solid";
import {TextInput} from "../../../../components/forms/text-input";
import {SelectInput} from "../../../../components/forms/select-input";
import {FileInput} from "../../../../components/forms/file-input";
import {useRouter} from "next/router";
import {ProductVariant} from "@medusajs/medusa";
import {useMedusa} from "../../../../hooks/medusa";
import {isProductWrapper} from "../../../../guards/isProductWrapper";
import {SHOWTIME_FORMAT} from "../../../../utils/date";
import AdminLayout from "../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../_app";

interface EditEventValues {
    id: string;
    venueArrangementId: string;
    title: string;
    description?: string;
    price: number;
    currencyCode: string;
    thumbnail: any;
    serviceFeeValue: number;
    variants: ProductVariant[];
    status: string;
    storeId: string
}

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {productId} = router.query
    const [updateEvent] = useUpdateEventMutation();
    const dispatch = useAppDispatch();
    const {data: currencies = []} = useGetCurrenciesQuery()
    const {data: venueArrangements = []} = useGetVenueArrangementsQuery()
    const {data: stores = []} = useGetStoresQuery()

    const [ variants, setVariants ] = useState<ProductVariant[] | undefined>([]);
    const {medusa} = useMedusa()

    const [product, setProduct] = useState<any>(undefined);
    const [getProduct] = useLazyGetProductQuery()



    useEffect(() => {
        if (!productId) return;
        const load = async () => {
            const result = (await getProduct(productId as string)).data
            if (isProductWrapper(result)) {
                setProduct(result.original)
                setVariants(result.original.variants)
            }
        }
        load()
    }, [productId])

    if (product === undefined || variants === undefined) return <></>
    return <Formik initialValues={{
            id: product.id,
            venueArrangementId: product.venueArrangement.id,
            thumbnail: product.thumbnail,
            title: product.title,
            description: product.description,
            price: product.variants[0].prices[0].amount/100,
            currencyCode: product.variants[0].prices[0].currency_code,
            serviceFeeValue: product.serviceFeeValue/100,
            status: product.status,
            storeId: product.store.id,
            variants
        }}
                onSubmit={async (values: EditEventValues) => {
                    try {
                        // only if new image uploaded which is when the value is an object
                        // representing the file input
                        if ( !(typeof values.thumbnail === 'string')) {
                            const imageResult = await medusa.admin.uploads.create(values.thumbnail)
                            if (imageResult.uploads && imageResult.uploads.length !== 0) {
                                values.thumbnail = imageResult.uploads[0].url;
                            }
                        }
                        values.id = productId as string;
                        values.variants = variants;
                        const event = await updateEvent({
                            ...values, price: values.price * 100, serviceFeeValue: values.serviceFeeValue * 100
                        }).unwrap()
                        setProduct(event)
                        dispatch(addSuccess("Event updated"))
                    } catch (e: any) {
                        dispatch(addError(e.data.error))
                    }
                }
                }>{props =>
            <Form>
                <div className="mb-6">
                    <div className="avatar">
                        <div className="w-24 rounded">
                            <img src={product.thumbnail} />
                        </div>
                    </div>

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
                                     optionValueField="id" defaultDisplay="Choose a store"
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
                {variants.map((v: ProductVariant, i: number) => (
                    <div key={v.id} className="mb-6">

                        <label className="block text-sm font-medium text-gray-700">
                            Event Date
                        </label>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker
                                value={variants[i].title}
                                onChange={(value) => {
                                    setVariants(variants => {
                                        const newVariants = JSON.parse(JSON.stringify(variants))
                                        newVariants[i].title = dayjs(value).format(SHOWTIME_FORMAT)
                                        return newVariants
                                    })
                                }}
                                renderInput={(params) => <TextField {...params} type={"text"}  />}
                            />
                        </LocalizationProvider>

                        {variants.length > 1  && <a className="align-middle inline-block" href="#" onClick={(e) => {
                            e.preventDefault();
                            setVariants(variants => {
                                const newVariants = JSON.parse(JSON.stringify(variants))
                                newVariants.splice(i, 1);
                                return newVariants
                            })

                        }}>
                            <TrashIcon className="h-5 w-5" aria-hidden="true" />
                        </a>}
                    </div>
                ))}
                <div className={"mb-6"}>
                    <a href={"#"} onClick={(e) => {
                        e.preventDefault();
                        setVariants(variants => {
                            const newVariants = JSON.parse(JSON.stringify(variants))
                            newVariants.push({title: dayjs().format(SHOWTIME_FORMAT)});
                            return newVariants ;
                        })
                    }}>Add Showtime</a>
                </div>
                <div className="mb-6">
                    <button className="btn btn-active" type="submit">Save Event</button>
                </div>
            </Form>}
        </Formik>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Edit Event"}>
            {page}
        </AdminLayout>
    )
}
