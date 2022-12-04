import {CardElement, useElements, useStripe} from '@stripe/react-stripe-js';
import {completeCart} from "../../store/cart-slice";
import {useAppDispatch} from "../../store/store";

export default function Form({clientSecret}) {
    const stripe = useStripe();
    const elements = useElements();
    const dispatch = useAppDispatch();


    async function handlePayment(e) {
        e.preventDefault()
        return stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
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