import {Message} from "../../../../components/message";

export default function Page({params}: any) {

    if (params.type === 'verify-email') {
        return <Message
            message={"You must verify your email address before placing an order. Please check your email to click on the verification link. Then try logging in again. If you need help, email us at mycomedytickets@gmail.com."}
            title={"Unverified Email"} type={"warning"}/>
    }
    return <div></div>
}