import {SelectInput} from "./select-input";
import {TextInput} from "./text-input";
import {TrashIcon} from "@heroicons/react/solid";
import * as React from "react";
import {useEffect, useState} from "react";
import {
    useGetAccountsQuery,
    useGetCurrenciesQuery,
    useGetProductCategoriesForUserQuery,
    useGetVenueArrangementsQuery,
    useInviteParticipantMutation,
    useLazyGetParticipantsQuery
} from "../../store/apiSlice";
import {FileInput} from "./file-input";
import {Form, Formik, FormikProps} from "formik";
import {formatDateStored} from "../../utils/date";
import {DropdownMultipleCombobox} from "../participant-picker";
import {Participant} from "../../models/models";
import Image from "next/image";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import Link from "next/link";
import {FaExternalLinkAlt} from "react-icons/fa";
import {addError, clearMessages} from "../../store/messages-slice";
import {imageWidthAndHeight} from "../../utils/image-dimensions";
import {scrollToTop} from "../../utils/scroll-to-top";
import {AppDispatch} from "../../store/store";
import Medusa from "@medusajs/medusa-js";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../utils/toast-options";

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
    variantId: string
    participants: Participant[]
    headliners: Participant[]
}
export type EventValues = {
    id?: string
    currencyCode: string
    venueArrangementId?: string;
    title: string;
    description?: string;
    shows: Show[]
    thumbnail: any;
    serviceFeeValue: number
    status: string
    productCategoryId: string
    accountId: string
    participantName: string
    participantEmail: string
}
const emptyShow: Show = {
    startDateTime: '', title: '',
    startDateTimeDate: new Date(),
    price: 0,
    variantId: "",
    participants: [],
    headliners: []
};

export const validateImage = async (dispatch: AppDispatch, medusa: Medusa, values: EventValues) => {
    dispatch(clearMessages())
    if ( !(typeof values.thumbnail === 'string') && values.thumbnail !== null) {
        const imageDimensions = await imageWidthAndHeight(values.thumbnail)
        if (imageDimensions.width !== imageDimensions.height || (imageDimensions.width < 400)) {
            dispatch(addError("Image must be square and at least 400x400"))
            scrollToTop()
            return false
        }
        const imageResult = await medusa.admin.uploads.create(values.thumbnail)
        if (imageResult.uploads && imageResult.uploads.length !== 0) {
            values.thumbnail = imageResult.uploads[0].url;
        }
    }
    return true
}

export const multiplyAmountsBy100 = (values: EventValues): EventValues => {
    const newValues = {...values}
    newValues.shows = values.shows.map(s => ( {...s, price: s.price*100} ))
    newValues.serviceFeeValue = values.serviceFeeValue*100
    return newValues
}

export function EventFormFields({onSubmit, initialValues, submitButtonText}: EventFormFieldsProps) {
    const {data: currencies = []} = useGetCurrenciesQuery()
    const {data: venueArrangements = []} = useGetVenueArrangementsQuery()
    const {data: productCategories = []} = useGetProductCategoriesForUserQuery({topLevel: false})
    const [getParticipants] = useLazyGetParticipantsQuery()
    const {data: accounts = []} = useGetAccountsQuery()
    const [inviteParticipant] = useInviteParticipantMutation()
    const [participants, setParticipants] = useState<Participant[]>([])
    const [render, setRender] = useState(0)
    const [loadParticipants, setLoadParticipants] = useState(0)
    const [showNewParticipantModal, setShowNewParticipantModal] = useState(false)
    const [newParticipantType, setNewParticipantType] = useState<string>()
    const [newParticipantShowIndex, setNewParticipantShowIndex] = useState(-1)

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

    const [venueArrangementId, setVenueArrangementId] = useState<string>();
    const [accountId, setAccountId] = useState<string>("");

    useEffect(() => {
        if (venueArrangements.length !== 0 && !initialValues.venueArrangementId) {
            setVenueArrangementId(venueArrangements[0]?.id)
        }
        if (accounts.length !== 0 && !initialValues.accountId) {
            setAccountId(accounts[0]?.id)
        }

    }, [venueArrangements, currencies, venueArrangementId, accountId, initialValues])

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

    return <Formik initialValues={initialValues} onSubmit={onSubmit}>{props =>
        <Form>
            {initialValues.id && <Link  className="float-right btn btn-secondary" target={"_blank"} href={`/store/events/view/${initialValues.id}?preview=true`}>Preview&nbsp;&nbsp;<FaExternalLinkAlt/> </Link>}

            {initialValues.thumbnail && <div className={"my-3"}>
                <div className="mb-3">
                    <Image src={initialValues.thumbnail} alt={initialValues.thumbnail} width={100} height={100}/>
                </div>
            </div>}
            <div className="mb-3">
                <div className="form-control w-full max-w-xs">
                    <FileInput label="Featured Image" name="thumbnail"
                               className="file-input file-input-bordered w-full max-w-xs"/>
                </div>
            </div>
            <div className="mb-3">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label={"Status"} name={"status"} options={["published", "draft"]}/>
                </div>
            </div>

            {productCategories && productCategories.length > 1 && <div className="mb-3">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label="Select a Category" className="select select-bordered"
                                 name="productCategoryId" optionDisplayField="name"
                                 optionValueField="id" defaultDisplay="Choose a Category"
                                 options={productCategories}/>
                </div>
            </div>}

            {accounts && accounts.length > 1 && <div className="mb-3">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label="Select an Account" className="select select-bordered"
                                 name="accountId" optionDisplayField="name"
                                 optionValueField="id" defaultDisplay="Choose an Account"
                                 options={accounts}/>
                </div>
            </div>}

            <div className="mb-3">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label="Select a Venue" className="select select-bordered"
                                 name="venueArrangementId" optionDisplayField="name"
                                 optionValueField="id" defaultDisplay="Choose a venue"
                                 options={venueArrangements}/>
                </div>
            </div>

            <div className="mb-3">
                <div className="form-control w-full max-w-xl">
                    <TextInput label="Event Title" name="title" type="text"
                               className="input input-bordered w-full"/>
                </div>
            </div>


            <div className="mb-3">
                <div className="form-control">
                    <TextInput label="Description" name="description" textarea
                               className="textarea textarea-bordered h-24 w-full max-w-xl"/>
                </div>
            </div>

            <div className={"mb-3"}>
                <div className="form-control w-full max-w-xs">
                    <SelectInput
                        label={"Select Currency"}
                        className="select select-bordered"
                        name={`currencyCode`} optionDisplayField="name"
                        optionValueField="code"
                        defaultDisplay="Choose currency" options={currencies}/>
                </div>
            </div>
            <div className="mb-3">
                <div className="form-control">
                    <TextInput label="Service Fee per Ticket" name="serviceFeeValue" type="text"
                               className="input input-bordered w-24"/>
                </div>
            </div>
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
                        <div className="mb-3">
                            <div className="form-control w-full max-w-xs">
                                <div className={"text-sm mb-1"}>Showtime</div>
                                <DatePicker selected={props.values.shows[i].startDateTimeDate} showTimeSelect autoComplete='off'
                                            dateFormat={'MMM d, yyyy h:mm a'}
                                            name={`shows[${i}].startDateTime`}
                                            onChange={(date: any) => dateTimeChanged(date, props, i)}
                                           className="input input-bordered w-full max-w-md"/>
                            </div>
                        </div>
                        <div className="mb-3">
                            <div className="form-control w-full max-w-md">
                                <TextInput label={`Subtitle (optional)`} name={`shows[${i}].title`} type="text"
                                           className="input input-bordered w-full max-w-md"/>
                            </div>
                        </div>
                        <div className="mb-3">
                            <div className="form-control w-24 max-w-xs">
                                <TextInput label="Price" name={`shows[${i}].price`} type="text"
                                           className="input input-bordered w-full max-w-xs"
                                />
                            </div>
                        </div>
                        <div className={"mb-3"}>
                            <div className={"text-sm font-medium text-gray-700 mb-1"}>Headliner</div>
                            <DropdownMultipleCombobox key={Math.random()} participants={participants} onCreateOption={e => {
                                setNewParticipantType("headliner")
                                setShowNewParticipantModal(true)
                                setNewParticipantShowIndex(i)
                                props.values.participantName = e
                            }} onChange={(val: any) => { show.headliners = val}} defaultValues={show.headliners}/>
                        </div>
                        <div className={"mb-3"}>
                            <div className={"text-sm font-medium text-gray-700 mb-1"}>Comics</div>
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
            <div className="my-3">
                <button className="btn btn-primary w-full md:w-auto" type="submit">{submitButtonText}</button>
            </div>
            <div className={`modal ${showNewParticipantModal ? 'modal-open' : ''}`}>
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Create Comic</h3>
                    <div className="py-4">
                        <div className="mb-3">
                            <div className="form-control w-full max-w-xl">
                                <TextInput label="Comic Name" name="participantName" type="text"
                                           className="input input-bordered w-full"/>
                            </div>
                        </div>
                        <div className="mb-3">
                            <div className="form-control w-full max-w-xl">
                                <TextInput label="Comic Email" name="participantEmail" type="text"
                                           className="input input-bordered w-full"/>
                            </div>
                        </div>
                    </div>
                    <div className={"pb-3 text-gray-500"}>We will email the comic and invite them to setup a profile.</div>
                    <div className="modal-action">
                        <button type={"button"} className="btn btn-ghost" onClick={e => setShowNewParticipantModal(false)}>Cancel</button>
                        <button type={"button"} className={"btn btn-primary"} onClick={e => createParticipant(props.values)}>Create</button>
                    </div>
                </div>
            </div>
            <ToastContainer/>
        </Form>}</Formik>
}