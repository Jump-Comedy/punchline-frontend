"use client"
import {PageName} from "../../../../components/page-name";
import {
    useCreateCustomerMutation,
    useCreateDraftOrderMutation,
    useGetDraftOrderInviteVariantsQuery
} from "../../../../store/apiSlice";
import {toShowtimeShort} from "../../../../utils/date";
import {TextInput} from "../../../../components/forms/text-input";
import {Form, Formik} from "formik";
import CustomerPersonalInfoFields from "../../../../components/customer-personal-info-fields";
import useCustomerInfoValues from "../../../../hooks/customer-info-values";
import {usePathname} from "next/navigation";
import {validateCustomerCartFields} from "../../../../utils/cart";
import {addError, addSuccess, clearMessages} from "../../../../store/messages-slice";
import {CartCustomerValues} from "../../cart/page";
import {scrollToTop} from "../../../../utils/scroll-to-top";
import {useAppDispatch} from "../../../../store/store";
import Image from 'next/image'
import React, {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {selectSite} from "../../../../store/site-slice";
import SeatSelectorForCompTickets from "../../../../components/seat-selector-for-comp-tickets";
import {VariantSeating} from "../../../../utils/seating";
import {ReserveSeatValues} from "../../../../components/seat-selector";

export type CreateDraftOrderValues = {
    selectedSeats?: ReserveSeatValues
    email: string
    code: string
    variantId: string
    quantity: number
    regionId: string
    _quantity?: number[]
}

export default function Page({params}: any) {
    const {customerInfoInitialValues, loggedIn} = useCustomerInfoValues()
    const pathname = usePathname()
    const dispatch = useAppDispatch()
    const {data: invite, isLoading} = useGetDraftOrderInviteVariantsQuery(params.code)
    const [createDraftOrder] = useCreateDraftOrderMutation()
    const [createCustomer] = useCreateCustomerMutation()
    const [claimTicketsLoader, setClaimTicketsLoader] = useState(false)
    const [ticketsClaimed, setTicketsClaimed] = useState(false)
    const site = useSelector(selectSite)
    const [variantIdsWhereSeatingHasBeenSelected, setVariantIdsWhereSeatingHasBeenSelected] = useState<string[]>([])
    const [variantSeating, setVariantSeating] = useState<VariantSeating>()
    const [selectedSeats, setSelectedSeats] = useState<ReserveSeatValues>()

    const [storeUrl, setStoreUrl] = useState("")
    useEffect(() => {
        setStoreUrl(`${window.location.protocol}//${window.location.hostname}`)
    }, [])

    const validateCustomerFields = async (values: CartCustomerValues) => {
        try {
            validateCustomerCartFields(values)
        } catch (e: any) {
            dispatch(addError(e.errors))
            scrollToTop()
            return false;
        }
        if (!loggedIn) {
            try {
                await createCustomer({
                    email: values.email,
                    first_name: values.firstName,
                    last_name: values.lastName,
                    password: Math.random() + ''
                }).unwrap()
                return true;
            } catch (e: any) {
                if (e.data.type === "duplicate_error") {
                    // duplicate, that's ok, we're just making sure there's an account
                    return true
                }
                dispatch(addError("A customer with this email already exists. Please login."))
                scrollToTop()
                return false
            }
        }
        return true;
    }

    const onSubmit = async (values: any) => {
        dispatch(clearMessages())
        setClaimTicketsLoader(true)
        setTicketsClaimed(false)
        const customer = await validateCustomerFields(values)
        if (customer) {
            try {
                const variant = invite?.variants.find(v => values.variantId === v.id)
                if (!variant) {
                    throw new Error("Could not find variant")
                } else if (variant.seatingChart && !variantIdsWhereSeatingHasBeenSelected.includes(variant.id)) {
                    setVariantSeating( {
                        seatSelectionsRequired: Number(values.quantity),
                        variantId: variant.id,
                        seatSelections: []
                    } )
                    return
                }
                await createDraftOrder({
                    selectedSeats,
                    email: values.email,
                    variantId: values.variantId,
                    code: params.code,
                    quantity: values.quantity,
                    regionId: values.regionId
                }).unwrap()
                dispatch(addSuccess("Your tickets have been claimed and emailed to you."))
                setTicketsClaimed(true)
            } catch (e: any) {
                dispatch(addError(e.data.error))
            }
        }
        setSelectedSeats(undefined)
        setClaimTicketsLoader(false)
        setVariantSeating(undefined)
        setVariantIdsWhereSeatingHasBeenSelected([])
        setClaimTicketsLoader(false)
    }
    if (!site) return <></>
    if (isLoading || !invite) return <div>Loading...</div>
    return <>
        <PageName title={"Comp Tickets"}/>
        <Formik enableReinitialize={true}
                initialValues={ {
                    ...customerInfoInitialValues,
                    _quantity: invite.variants.map(() => invite.defaultTicketsPerShowPerEmail),
                    regionId: localStorage.getItem("regionId"), quantity: 0, variantId: '', code: params.code}
                }
                onSubmit={(values) => undefined}>{props => <Form>
            <div className={"flex flex-col gap-y-8 max-w-2xl"}>
            <CustomerPersonalInfoFields marketingOptIn={false} enableCustomerLogin={site.enableCustomerLogin} storeUrl={storeUrl} loggedIn={loggedIn} props={props} pathname={pathname}/>


        {invite.variants.map((v, idx) => <div key={v.id} className={"flex gap-8"}>

            <div className="md:flex md:items-center md:justify-between md:space-x-5">
                <div className="flex items-start space-x-5">
                    <div className="flex-shrink-0">
                        <div className="relative">
                            <Image
                                className="h-16 w-16 rounded-full"
                                height={200}
                                width={200}
                                src={v.product.thumbnail as string}
                                alt={v.product.title}
                            />
                            <span className="absolute inset-0 shadow-inner rounded-full" aria-hidden="true" />
                        </div>
                    </div>
                    <div className="pt-1.5">
                        <h1 className="text-xl font-bold text-gray-900">{v.product.title}</h1>
                        <p className="text-sm font-medium text-gray-500">
                            <span className="text-gray-900">
                                {toShowtimeShort(v.options[0].value)}
                            </span>
                        </p>
                    </div>
                </div>
                {!ticketsClaimed && <div className="mt-6 flex flex-row gap-x-4 items-center">
                    <div className={"w-24"}><TextInput name={`_quantity[${idx}]`}/></div>
                    <button className={`btn btn-primary ${claimTicketsLoader ? 'disabled' : ''}`} disabled={claimTicketsLoader} onClick={async () => {
                        props.values.quantity = props.values._quantity[idx] as number
                        props.values.variantId = v.id
                        await onSubmit(props.values)
                    }
                    } type={"button"}>
                        {claimTicketsLoader ? 'Claiming...' : <>
                            {v.seatingChart && !selectedSeats && 'Select Seats'}
                            { ((v.seatingChart && selectedSeats) || (!v.seatingChart)) && 'Claim Tickets '}
                        </>}
                    </button>
                </div>}
                {ticketsClaimed && <div className="mt-6 flex flex-row gap-x-4">Tickets emailed to you!</div>}
            </div>
        </div>)}
            </div></Form>}</Formik>

        {variantSeating && <SeatSelectorForCompTickets variantSeating={ variantSeating  } onSeatsSelected={ (values) => {
            setSelectedSeats(values)
            setVariantIdsWhereSeatingHasBeenSelected(v => {
                const newOne = structuredClone(v)
                newOne.push(variantSeating.variantId)
                return newOne
            })
            setClaimTicketsLoader(false)
        }} onCancel={() => {
            setSelectedSeats(undefined)
            setClaimTicketsLoader(false)
            setVariantSeating(undefined)
            setVariantIdsWhereSeatingHasBeenSelected([])
        }
        }

        />}
    </>
}




