"use client"
import {Form, Formik, FormikValues} from "formik";
import {FaStar} from "react-icons/fa";
import {TextInput} from "./forms/text-input";
import {useEffect, useState} from "react";
import {useStoreUser} from "../hooks/store-user";
import {toastOptions} from "../utils/toast-options";
import {toast, ToastContainer} from "react-toastify";
import Button from "./forms/button";
import {useGetSingleReviewMutation, usePostReviewMutation} from "../store/apiSlice";
import Link from "next/link";
import {usePathname, useSearchParams} from "next/navigation";
import {Review} from "../models/models";
import {isReview} from "../guards/isReview";
import {ReadonlyURLSearchParams} from "next/dist/client/components/navigation";

type RatingContext = {
    participantId?: string
    variantId?: string
}

export type GetSingleReviewValues = {
    participantId?: string
    variantId?: string
    encryptedCustomerId?: string | null
}

export type ReviewValues = GetSingleReviewValues & {
    rating: number
    note?: string,
}

export default function Rating(context: RatingContext) {
    const pathname = usePathname()
    const searchParams = useSearchParams() as ReadonlyURLSearchParams
    const rating = searchParams.get("rating")
    const encryptedCustomerId = searchParams.get("ecid")
    const {loggedIn} = useStoreUser()
    const [postReview] = usePostReviewMutation()
    const [getSingleReview, getSingleReviewStatus] = useGetSingleReviewMutation()
    const [initialValues, setInitialValues] = useState<FormikValues>({rating: 0, note: ""})
    const [review, setReview] = useState<Review>()
    const [reviewPosted, setReviewPosted] = useState(false)
    const [exceptionWhenLoadingReview, setExceptionWhenLoadingReview] = useState(false)

    useEffect(() => {
        if (!loggedIn && !encryptedCustomerId) {
           return
        }
        const load = async () => {
            try {
                const result = await getSingleReview({
                    participantId: context.participantId,
                    variantId: context.variantId,
                    encryptedCustomerId
                }).unwrap()
                if (isReview(result)) {
                    setReview(result)
                    setInitialValues({
                        rating: result.rating,
                        note: result.note
                    })
                }
            } catch (e: any) {
                setExceptionWhenLoadingReview(true)
            }

        }
        if (rating) {
            load().then(() => rate(parseInt(rating)))
        } else {
            load()
        }
    }, [loggedIn, rating, encryptedCustomerId])

    const rate = async (rating: number) => {
        try {
            const r = await postReview({...context, rating, note: review?.note, encryptedCustomerId}).unwrap()
            setReview(r)
        } catch (e: any) {
            toast.warning("Star rating could not be recorded", toastOptions)
        }
    }
    const colorClassName = (rating: number) => {
        return (review && review.rating && rating <= review.rating) ? "text-yellow-500" : ""
    }

    if (getSingleReviewStatus.isLoading) return <div>Loading...</div>
    return <Formik enableReinitialize={true} initialValues={ initialValues } onSubmit={async (values) => {
        try {
            await postReview({...context, ...values, rating: review ? review.rating : 0, encryptedCustomerId}).unwrap()
            setReviewPosted(true)
        } catch (e: any) {
            toast.warning("Review could not be posted", toastOptions)
        }
    }
    }>{props => <Form>
        <div className={"flex flex-col gap-y-4 max-w-2xl"}>
            <div className={"flex gap-x-1.5 items-center"}>
                <p>
                    What did you think?
                </p>
                <FaStar className={`text-3xl ${colorClassName(1)}`} onClick={(e => rate( 1))}/>
                <FaStar className={`text-3xl ${colorClassName(2)}`} onClick={(e => rate(2))}/>
                <FaStar className={`text-3xl ${colorClassName(3)}`} onClick={(e => rate(3))}/>
                <FaStar className={`text-3xl ${colorClassName(4)}`} onClick={(e => rate(4))}/>
                <FaStar className={`text-3xl ${colorClassName(5)}`} onClick={(e => rate(5))}/>

                {!loggedIn && (!encryptedCustomerId || exceptionWhenLoadingReview) && <div className={"text-gray-500"}>You must be logged in to post a review - <Link
                    className={'text-gray-600 font-semibold underline'}
                    href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=${pathname}`}>log
                    in</Link>.</div>}
            </div>
            {review && review.rating && !reviewPosted && <div className={"flex flex-col gap-y-4"}>
                        <TextInput placeholder={"Leave a note (optional)"} textarea={true} name={"note"}/>
                        <div className={"flex gap-x-4 items-center"}>
                            <div>
                                <Button type={"submit"}>Update Review</Button>
                            </div>
                            <div className={"w-64 text-gray-500 text-sm"}>
                                Your name will not be visible to anyone.
                            </div>
                        </div>
            </div>}
            {reviewPosted && <div>Thank you for posting a review!</div>}

        </div>
        <ToastContainer/>
    </Form>}</Formik>
}