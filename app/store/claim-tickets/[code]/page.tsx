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
import Button from "../../../../components/forms/button";
import CustomerPersonalInfoFields from "../../../../components/customer-personal-info-fields";
import useCustomerInfoValues from "../../../../hooks/customer-info-values";
import {usePathname} from "next/navigation";
import {validateCustomerCartFields} from "../../../../utils/cart";
import {addError, addSuccess} from "../../../../store/messages-slice";
import {CartCustomerValues} from "../../cart/page";
import {useMedusa} from "../../../../hooks/medusa";
import {scrollToTop} from "../../../../utils/scroll-to-top";
import {useAppDispatch} from "../../../../store/store";
import Image from 'next/image'

export type CreateDraftOrderValues = {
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
    const {medusa} = useMedusa()
    const dispatch = useAppDispatch()
    const {data: variants = [], isLoading} = useGetDraftOrderInviteVariantsQuery(params.code)
    const [createDraftOrder] = useCreateDraftOrderMutation()
    const [createCustomer] = useCreateCustomerMutation()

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

    if (isLoading) return <div>Loading...</div>
    return <>
        <PageName title={"Claim Tickets"}/>
        <Formik enableReinitialize={true}
                initialValues={ {
                    ...customerInfoInitialValues,
                    _quantity: variants.map(() => 2),
                    regionId: localStorage.getItem("regionId"), quantity: 0, variantId: '', code: params.code}
                }
                onSubmit={async (values: any) => {
                    const customer = await validateCustomerFields(values)
                    if (customer) {
                        try {
                            await createDraftOrder({
                                email: values.email,
                                variantId: values.variantId,
                                code: params.code,
                                quantity: values.quantity,
                                regionId: values.regionId
                            }).unwrap()
                            dispatch(addSuccess("Your tickets have been claimed and emailed to you."))
                        } catch (e: any) {
                            console.log(e)
                            dispatch(addError("Problem claiming tickets"))
                        }
                    }
        }}>{props => <Form>
            <div className={"flex flex-col gap-y-8 max-w-2xl"}>
            <CustomerPersonalInfoFields loggedIn={loggedIn} props={props} pathname={pathname}/>


        {variants.map((v, idx) => <div key={v.id} className={"flex gap-8"}>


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
                    {/*
          Use vertical padding to simulate center alignment when both lines of text are one line,
          but preserve the same layout if the text wraps without making the image jump around.
        */}
                    <div className="pt-1.5">
                        <h1 className="text-xl font-bold text-gray-900">{v.product.title}</h1>
                        <p className="text-sm font-medium text-gray-500">
                            <span className="text-gray-900">
                                {toShowtimeShort(v.options[0].value)}
                            </span>
                        </p>
                    </div>
                </div>
                <div className="mt-6 flex flex-col-reverse justify-stretch space-y-4 space-y-reverse sm:flex-row-reverse sm:justify-end sm:space-x-reverse sm:space-y-0 sm:space-x-3 md:mt-0 md:flex-row md:space-x-3">
                    <div className={"w-16"}><TextInput name={`_quantity[${idx}]`}/></div>
                    <Button onClick={() => {
                        props.setFieldValue("quantity", props.values._quantity[idx])
                        props.values.variantId = v.id
                    }
                    } type={"submit"}>Claim Tickets</Button>
                </div>
            </div>
        </div>)}
            </div></Form>}</Formik>
    </>
}




