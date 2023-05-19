import {Form, Formik} from "formik";
import {TextInput} from "./text-input";
import Link from "next/link";
import {CartCustomerValues} from "../../app/store/cart/page";
import {usePathname} from "next/navigation";

type CustomerFieldsForCheckoutProps = {
    onSubmit: (values: CartCustomerValues) => void
    initialValues: CartCustomerValues
    showPaymentSection: boolean
    loggedIn: boolean

}
export default function CustomerFieldsForCheckout({showPaymentSection, initialValues, loggedIn, onSubmit}: CustomerFieldsForCheckoutProps) {
    const pathname = usePathname()

    return <Formik enableReinitialize={true} initialValues={initialValues} onSubmit={onSubmit}>{props => <Form>
        <div className="mt-4">
            <div className="mt-1 flex flex-wrap gap-2 md:gap-2">
                <div className="form-control w-full">
                    <TextInput label="First Name" name="firstName" type="text"
                               readOnly={props.values.firstName && loggedIn}
                               className={`input w-full ${props.values.firstName && loggedIn ? 'input-disabled focus:ring-0 outline-0 border-none' : 'input-bordered '}`}/>
                </div>
                <div className="form-control w-full">
                    <TextInput label="Last Name" name="lastName" type="text"
                               readOnly={props.values.lastName && loggedIn}
                               className={`input w-full ${props.values.lastName && loggedIn ? 'input-disabled focus:ring-0 outline-0 border-none' : 'input-bordered '}`}/>
                </div>
                <div className="form-control w-full">
                    <TextInput label="Email" name="email" type="text" autoComplete="email"
                               readOnly={props.values.email && loggedIn}
                               className={`input w-full ${props.values.email && loggedIn ? 'input-disabled focus:ring-0 outline-0 border-none' : 'input-bordered '}`}/>
                </div>
                {!loggedIn && <div className="mt-1 mb-1">
                    <Link href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=/${pathname}`} className="btn-link a-sign-in-link">
                        or Sign In (social logins available)
                    </Link></div>}
            </div>
        </div>
        <div className="mt-4">
            {!showPaymentSection && <button
                type={"submit"}
                className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
            >
                Continue to Payment
            </button>}
        </div>
    </Form>}</Formik>
}