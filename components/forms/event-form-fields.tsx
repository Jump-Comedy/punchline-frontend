import {SelectInput} from "./select-input";
import {TextInput} from "./text-input";
import {TrashIcon} from "@heroicons/react/solid";
import * as React from "react";
import {useEffect, useState} from "react";
import {
    useGetCurrenciesQuery,
    useGetProductCategoriesForUserQuery,
    useInviteParticipantMutation,
    useLazyGetParticipantsQuery
} from "../../store/apiSlice";
import {FileInput} from "./file-input";
import {Form, Formik, FormikProps} from "formik";
import {formatDateStored} from "../../utils/date";
import {DropdownMultipleCombobox} from "../participant-picker";
import {Participant, PlaceAddress} from "../../models/models";
import Image from "next/image";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import Link from "next/link";
import {FaCopy, FaExternalLinkAlt} from "react-icons/fa";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../utils/toast-options";
import Places from "../places";
import {makeSlugUrl} from "../../utils/slug";
import {useSelector} from "react-redux";
import {selectAccount} from "../../store/account-slice";
import useSeatingCharts from "../../hooks/seating-charts";
import {PAYMENT_STRATEGIES} from "../../utils/reference";
import VariantSeatingManager from "../variant-seating-manager";
import useProductCategories from "../../hooks/product-categories";
import SingleImageUpload from "./single-image-upload";
type EventFormFieldsProps = {
    onSubmit: (a: EventValues) => void
    initialValues: EventValues
    submitButtonText: string
}

export type Show = {
    startDateTime: string
    startDateTimeDate: Date
    title: string
    price: number
    inventoryQuantity?: number
    seatingChartId?: string
    variantId: string
    participants: Participant[]
    headliners: Participant[]
    startAt?: Date
    endAt?: Date
}
export type EventValues = {
    id?: string
    currencyCode: string
    providerPlaceId?: string; // outgoing
    title: string;
    handle: string | null
    description?: string;
    shows: Show[]
    thumbnail: any;
    status: string
    productCategoryId: string
    accountId: string
    participantName: string
    participantEmail: string
    venue?: PlaceAddress // incoming
    orderCount?: number
    paymentStrategy: string
    eligibleForContestGiveaway?: boolean
    availableAt?: Date
    externalOrderUrl?: string
}
const emptyShow: Show = {
    startDateTime: '', title: '',
    startDateTimeDate: new Date(),
    price: 0,
    variantId: "",
    participants: [],
    headliners: []
};

export const multiplyAmountsBy100 = (values: EventValues): EventValues => {
    const newValues = {...values}
    newValues.shows = values.shows.map(s => ( {...s, price: s.price*100} ))
    return newValues
}

export function EventFormFields({onSubmit, initialValues, submitButtonText}: EventFormFieldsProps) {
    const account = useSelector(selectAccount)
    const {data: currencies = []} = useGetCurrenciesQuery()
    const productCategories = useProductCategories()
    const [getParticipants] = useLazyGetParticipantsQuery()
    const [inviteParticipant] = useInviteParticipantMutation()
    const [participants, setParticipants] = useState<Participant[]>([])
    const [render, setRender] = useState(0)
    const [loadParticipants, setLoadParticipants] = useState(0)
    const [showNewParticipantModal, setShowNewParticipantModal] = useState(false)
    const [newParticipantType, setNewParticipantType] = useState<string>()
    const [newParticipantShowIndex, setNewParticipantShowIndex] = useState(-1)
    const [submitting, setSubmitting] = useState(false)
    const seatingCharts = useSeatingCharts()
    const [variantIdForSeatingChartManagement, setVariantIdForSeatingChartManagement] = useState<string>()

    const createParticipant = async (values: EventValues) => {
        let participant
        try {
            participant = await inviteParticipant({
                participantName: values.participantName,
                participantEmail: values.participantEmail
            }).unwrap()
            toast.success(`Added comic`, toastOptions);
        } catch (e: any) {
            toast.warning(`Could not add comic.`, toastOptions);
            return;
        }
        if (newParticipantType === "headliner") {
            values.shows[newParticipantShowIndex].headliners.push({name: values.participantName, id: participant.id} as Participant)
        } else if (newParticipantType === "comic") {
            values.shows[newParticipantShowIndex].participants.push({name: values.participantName, id: participant.id} as Participant)
        }
        setShowNewParticipantModal(false)
        setLoadParticipants(p => p+1)
    }

    useEffect(() => {
        if (!getParticipants) return
        const load = async () => {
            setParticipants( (await getParticipants()).data as Participant[])
        }
        load()
    }, [getParticipants, loadParticipants])

    const dateTimeChanged = (date: Date, props: FormikProps<EventValues>, index: number) => {
        props.setFieldValue(`shows[${index}].startDateTimeDate`, date)
        props.setFieldValue(`shows[${index}].startDateTime`, formatDateStored(date.toString()))
    }

    const submitHandler = async (values: EventValues) => {
        try {
            setSubmitting(true)
            values.accountId = account?.id as string
            await onSubmit(values)
            setSubmitting(false)
        } catch (e: any) {
            setSubmitting(false)
            throw e
        }
    }
    if (!account || !productCategories) return <div>Loading...</div>
    return <><Formik initialValues={initialValues} onSubmit={submitHandler}>{props =>
        <Form>
            <ToastContainer/>
            <div className={"grid grid-cols-1 md:grid-cols-2 items-start"}>
                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 max-w-lg">

                    <div className={"flex gap-x-4 items-end"}>
                    <SelectInput label="How do you want to get paid?"
                                 disabled={initialValues.orderCount !== 0}
                                 name="paymentStrategy" optionDisplayField="name"
                                 optionValueField="id" defaultDisplay="Select an option"
                                 options={ PAYMENT_STRATEGIES }/>
                        <div className="tooltip" data-tip="You can choose between receiving automatic payments to your Stripe account at the time of order being placed, or receiving the funds after the event is over in a one-time payment. This setting cannot be changed once the first order has been received.">
                            <div className={"text-xs text-gray-500 mb-3"}>What is this?</div>
                        </div>
                    </div>
                    {account?.tradableBitsAccountId && <div className={"w-64"}><SelectInput defaultValue={true} label="Allow scratch-and-win promo codes"
                                     name="eligibleForContestGiveaway"
                                     optionDisplayField={"name"}
                                     optionValueField="id"
                                     options={ [ {id: true, name: 'Allow'}, {id: false, name: `Don't allow`}] }/></div>
                   }
                    <SelectInput label={"Status"} name={"status"} options={["published", "draft"]}/>

                    {productCategories && productCategories.length > 1 &&  <SelectInput label="Select a Collection"
                                                                                        name="productCategoryId" optionDisplayField="name"
                                                                                        optionValueField="id" defaultDisplay="Choose a Category"
                                                                                        options={productCategories}/>
                    }
                    <div>
                        <div className={"block text-sm font-medium text-gray-700"}>Venue</div>
                        <Places name={"providerPlaceId"} defaultValue={ {
                            label: initialValues.venue ? initialValues.venue.name : '',
                            value: initialValues.venue ? initialValues.venue.id : ''}
                        } onChange={ (pa: PlaceAddress) => {
                            props.setFieldValue("providerPlaceId", pa.id)
                        }}/>
                    </div>
                    <TextInput label="Event Title" name="title" type="text" />

                    <TextInput label="Description" name="description" textarea />

                    <div className="form-control w-full max-w-xs">
                        <div className={"text-sm mb-1 font-semibold"}>Make this event available on the web at (leave blank if selling immediately)</div>
                        <DatePicker selected={props.values.availableAt} showTimeSelect autoComplete='off'
                                    dateFormat={'MMM d, yyyy h:mm a'}
                                    name={`availableAt`}
                                    onChange={(date: any) => {
                                        props.setFieldValue(`availableAt`, date)
                                    }}
                        />
                    </div>

                    <TextInput label="External Order URL (leave blank if selling on JC)" name="externalOrderUrl" />

                    <SelectInput
                        label={"Select Currency"}
                        name={`currencyCode`} optionDisplayField="name"
                        optionValueField="code"
                        defaultDisplay="Choose currency" options={currencies}/>
            <div className={"mb-3"}>
                <a className={"btn btn-accent"} href={"#"} onClick={(e) => {
                    e.preventDefault();
                    props.values.shows.push(emptyShow);
                    setRender(r => r+1)
                }}>Add Another Showtime</a>
            </div>
            <div className={"flex gap-2 flex-wrap"}>
            {props.values.shows.map((show, i) => (
                <div key={i} className={"rounded-xl bg-gray-200 w-full max-w-md  overflow-hidden"}>
                    <h2 className={"text-2xl p-2 bg-accent text-center"}>Show {i + 1}</h2>

                    <div key={i} className={"p-6"}>
                        <div className="mb-3 flex flex-col gap-y-3">
                            <div className="form-control w-full max-w-xs">
                                <div className={"text-sm mb-1"}>Showtime</div>
                                <DatePicker selected={props.values.shows[i].startDateTimeDate} showTimeSelect autoComplete='off'
                                            dateFormat={'MMM d, yyyy h:mm a'}
                                            name={`shows[${i}].startDateTime`}
                                            onChange={(date: any) => dateTimeChanged(date, props, i)}
                                          />
                            </div>
                            <div className="form-control w-full max-w-xs">
                                <div className={"text-sm mb-1"}>Start selling this price at... (optional, used for early bird)</div>
                                <DatePicker selected={props.values.shows[i].startAt} showTimeSelect autoComplete='off'
                                            dateFormat={'MMM d, yyyy h:mm a'}
                                            name={`shows[${i}].startAt`}
                                            onChange={(date: any) => {
                                                props.setFieldValue(`shows[${i}].startAt`, date)
                                            }}
                                />
                            </div>
                            <div className="form-control w-full max-w-xs">
                                <div className={"text-sm mb-1"}>Stop selling this price at... (optional, used for early bird)</div>
                                <DatePicker selected={props.values.shows[i].endAt} showTimeSelect autoComplete='off'
                                            dateFormat={'MMM d, yyyy h:mm a'}
                                            name={`shows[${i}].endAt`}
                                            onChange={(date: any) => {
                                                props.setFieldValue(`shows[${i}].endAt`, date)
                                            }}
                                />
                            </div>

                        </div>
                                <TextInput label={`Subtitle (optional)`} name={`shows[${i}].title`} type="text"
                                          />
                                <TextInput label="Price" name={`shows[${i}].price`} type="text"
                                />
                        {props.values.shows[i].inventoryQuantity !== undefined && <div className="mb-3">
                            <div className="form-control w-36 max-w-xs">
                                <TextInput label="Tickets Remaining" name={`shows[${i}].inventoryQuantity`} type="text"
                                />
                            </div>
                        </div>}
                        {seatingCharts && seatingCharts.length !== 0 && <div className={"mb-3 flex gap-x-2 items-end"}>
                            <SelectInput defaultDisplay={"Select Seating Chart"} name={`shows[${i}].seatingChartId`} label={"Seating Chart (optional)"} options={seatingCharts} optionValueField={"id"} optionDisplayField={"name"}/>
                            {show.variantId ? <button type={"button"} className={"text-sm underline mb-2"} onClick={() => setVariantIdForSeatingChartManagement(show.variantId)}>Manage Seats</button> : <div className={"text-xs"}>Save show to see more options</div>}
                        </div>}
                        <div className={"mb-3"}>
                            <div className={"text-sm font-medium text-gray-700 mb-1"}>Headliner (optional)</div>
                            <DropdownMultipleCombobox key={Math.random()} participants={participants} onCreateOption={e => {
                                setNewParticipantType("headliner")
                                setShowNewParticipantModal(true)
                                setNewParticipantShowIndex(i)
                                props.values.participantName = e
                            }} onChange={(val: any) => { show.headliners = val}} defaultValues={show.headliners}/>
                        </div>
                        <div className={"mb-3"}>
                            <div className={"text-sm font-medium text-gray-700 mb-1"}>Comics (optional)</div>
                            <DropdownMultipleCombobox key={Math.random()} participants={participants} onCreateOption={e => {
                                setNewParticipantType("comic")
                                setShowNewParticipantModal(true)
                                setNewParticipantShowIndex(i)
                                props.values.participantName = e
                            }}  onChange={(val: any) => { show.participants = val}} defaultValues={show.participants}/>
                        </div>
                        <a className="align-middle inline-block" href="#" onClick={(e) => {
                            e.preventDefault();
                            props.values.shows.splice(i, 1);
                            setRender(r => r+1)

                        }}>
                            <TrashIcon className="h-5 w-5" aria-hidden="true"/>
                        </a>
                    </div>
                </div>
            ))}</div>
            <div className={`modal ${showNewParticipantModal ? 'modal-open' : ''}`}>
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Create Comic</h3>
                    <div className="py-4">
                                <TextInput label="Comic Name" name="participantName" type="text"
                                           />
                                <TextInput label="Comic Email" name="participantEmail" type="text"
                                           />
                    </div>
                    <div className={"pb-3 text-gray-500"}>We will email the comic and invite them to setup a profile.</div>
                    <div className="modal-action">
                        <button type={"button"} className="btn btn-ghost" onClick={e => setShowNewParticipantModal(false)}>Cancel</button>
                        <button type={"button"} className={"btn btn-primary"} onClick={e => createParticipant(props.values)}>Create</button>
                    </div>
                </div>
            </div>
            <ToastContainer/>
            </div>

                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 max-w-lg">
                    {initialValues.id && <div className={"flex gap-4"}>
                        <Link  className="float-right btn btn-accent btn-xs" target={"_blank"} href={`/store/events/view/${initialValues.id}/preview`}>Preview&nbsp;&nbsp;<FaExternalLinkAlt/> </Link>
                        <button type={"button"}  className="float-right btn btn-accent btn-xs" onClick={() => {
                            navigator.clipboard.writeText(makeSlugUrl(`e/${initialValues.handle}`));
                            toast.success("Copied URL!", toastOptions)}}>Copy Event URL<FaCopy/>
                        </button>
                    </div>}
                    {initialValues.thumbnail && <SingleImageUpload thumbnail={initialValues.thumbnail}/>}
                </div>

            </div>
            <div className="my-3">
                <button className="btn btn-primary w-full md:w-auto mb-40" type="submit">{submitting ? 'Submitting...' : submitButtonText}</button>
            </div>
            </Form>}</Formik>

        {variantIdForSeatingChartManagement && <VariantSeatingManager onClose={() => setVariantIdForSeatingChartManagement("")} variantId={variantIdForSeatingChartManagement}/>}

    </>
}