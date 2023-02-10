import {AccountLink} from "../models/models";
import {useRouter} from "next/router";
import {Button} from "@mui/material";
import {useLazyGetAccountLinksQuery} from "../store/apiSlice";

type StripeCreateAccountLinksProps = {
    text?: string
    label?: string
}

export default function StripeCreateAccountLinks({text = "Your Stripe account is not setup.", label = "Setup Account"}: StripeCreateAccountLinksProps) {

    const router = useRouter()
    const [getAccountLinks] = useLazyGetAccountLinksQuery()
    const resume = async () => {
        const accountLink: AccountLink = (await getAccountLinks()).data as AccountLink
        router.push(accountLink.url)
    }

    return <><p>{text}</p><Button onClick={resume} className={"btn btn-primary"}>{label}</Button></>
}