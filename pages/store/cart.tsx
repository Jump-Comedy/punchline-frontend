import {useSelector} from "react-redux";
import {replaceCart, selectCartState} from "../../store/cart-slice";
import Paper, {Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow} from "@mui/material";
import StoreLayout from "../../components/layout/store-layout";
import {Elements} from '@stripe/react-stripe-js';
import {loadStripe} from '@stripe/stripe-js';
import Form from "../../components/Form";
import {useState} from "react";
import Medusa from "@medusajs/medusa-js";
import {useAppDispatch} from "../../store/store";
const medusa = new Medusa({baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BASE_URL as string, maxRetries: 3});

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);

export default function Cart() {
    const [showStripeForm, setShowStripeForm] = useState(false);
    const cart = useSelector(selectCartState);
    const dispatch = useAppDispatch();
    const [clientSecret, setClientSecret] = useState<string>()

    const pay = async () => {
        await medusa.carts.update(cart.id as string, {
            email: 'zarars@gmail.com'
        })
        console.log("cart updated...")

        if (cart.payment_sessions && cart.payment_sessions.length !== 0) {
            console.log("payment session exists")
            //select stripe payment session
            medusa.carts.setPaymentSession(cart.id as string, {
                provider_id: 'stripe'
            }).then(async ({cart}) => {
                console.log(" successfully set payent session, setting client secret ", cart.payment_session)
                setClientSecret(cart.payment_session?.data.client_secret as string);
                console.log("cart after setting payment session", cart)
                await dispatch(replaceCart(cart))
                setShowStripeForm(true)
            }).catch((e) => {
                console.log("didn't work ", e)
            })
            return;
        }
        console.log("not exists")
        medusa.carts.createPaymentSessions(cart.id as string)
            .then(({cart}) => {
                //check if stripe is selected
                console.log("in create payment sessions not exists..is stripe available")
                const isStripeAvailable = cart.payment_sessions?.some((session) => session.provider_id === 'stripe');
                if (!isStripeAvailable) {
                    return;
                }
                console.log("strip is available")

                //select stripe payment session
                medusa.carts.setPaymentSession(cart.id, {
                    provider_id: 'stripe'
                }).then(({cart}) => {
                    console.log("set payment session")
                    setClientSecret(cart.payment_session?.data.client_secret as string);
                    dispatch(replaceCart(cart))
                    setShowStripeForm(true)
                }).catch(e => {
                    console.log("nope ", e)
                })
            })
    }
    return <StoreLayout>
        <TableContainer>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Item</TableCell>
                        <TableCell>Quantity</TableCell>
                        <TableCell>Amount</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {cart && cart.items && cart.items.map(item => (
                        <TableRow key={item.id}>
                            <TableCell>{item.title} {item.variant.title}</TableCell>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell>{item.total}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
        <Button onClick={pay}>Pay Now</Button>*

        {showStripeForm && <div>
            hi there
            {clientSecret && (
                <Elements stripe={stripePromise} options={{
                    clientSecret
                }}>
                    <Form clientSecret={clientSecret}  />
                </Elements>
            )}
        </div>}
    </StoreLayout>
}