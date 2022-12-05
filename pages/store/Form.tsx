import {CardElement, useElements, useStripe} from '@stripe/react-stripe-js';
import {completeCart} from "../../store/cart-slice";
import {useAppDispatch} from "../../store/store";
import {StripeCardElement} from "@stripe/stripe-js";

type FormProps = {
    clientSecret: string;
}
export default function Form({clientSecret}: FormProps) {
    const stripe = useStripe();
    const elements = useElements();
    const dispatch = useAppDispatch();


    async function handlePayment(e: any) {
        e.preventDefault()
        stripe?.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements?.getElement(CardElement) as StripeCardElement,
                billing_details: {
                    email: "zarars@gmail.com",
                    address: {
                        postal_code: "L6S2S3"
                    }
                }
            }
        }).then(({ error, paymentIntent }) => {
            if (!error) {
                dispatch(completeCart())
            }

        })
    }

    return (
        <form>
            <CardElement />
            <button onClick={handlePayment}>Submit</button>
        </form>
    );
};