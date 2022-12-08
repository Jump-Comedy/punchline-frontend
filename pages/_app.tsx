import '../styles/globals.css'
import type {AppProps} from 'next/app'
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import {useAppDispatch, wrapper} from "../store/store";
import {fetchCart} from "../store/cart-slice";
import {useEffect} from "react";
import {useRouter} from "next/router";
import {clearMessages} from "../store/messages-slice";

function App({ Component, pageProps }: AppProps) {
    const router = useRouter()
    const dispatch = useAppDispatch();
    dispatch(fetchCart())
    const handleRouteChange = (url, { shallow }) => {
        dispatch(clearMessages())
    }

    useEffect(() => {
        router.events.on('routeChangeStart', handleRouteChange)
    }, []);

    return <Component {...pageProps} />
}
export default wrapper.withRedux(App);
