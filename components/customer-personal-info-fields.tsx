import {TextInput} from "./forms/text-input";
import Link from "next/link";
import {FormikProps} from "formik";

type CustomerPersonalInfoFieldsProps = {
    loggedIn: boolean
    props: FormikProps<any>
    pathname: string | null
}
export default function CustomerPersonalInfoFields({props, loggedIn, pathname}: CustomerPersonalInfoFieldsProps) {
    return <div className="mt-4">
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
                <Link target={"_top"} href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=/${pathname}`} className="btn-link a-sign-in-link">
                    or Sign In (social logins available)
                </Link></div>}
        </div>
    </div>
}