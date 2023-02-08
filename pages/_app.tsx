import '../styles/globals.css'
import type {AppProps} from 'next/app'
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import {useAppDispatch, wrapper} from "../store/store";
import {fetchCart} from "../store/cart-slice";
import {ReactElement, ReactNode, useEffect} from "react";
import {useRouter} from "next/router";
import {clearMessages} from "../store/messages-slice";
import {NextPage} from "next";

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
    getLayout?: (page: ReactElement) => ReactNode
}

type AppPropsWithLayout = AppProps & {
    Component: NextPageWithLayout
}

function App({ Component, pageProps }: AppPropsWithLayout) {
    const router = useRouter()
    const dispatch = useAppDispatch();
    dispatch(fetchCart())

    useEffect(() => {
        const handleRouteChange = () => {
            dispatch(clearMessages())
        }
        router.events.on('routeChangeStart', handleRouteChange)
    }, [router.events, dispatch]);

    const getLayout = Component.getLayout ?? ((page) => page)
    return getLayout(<Component {...pageProps} />)
}
export default wrapper.withRedux(App);
