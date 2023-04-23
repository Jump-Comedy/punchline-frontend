import '../styles/globals.css'
import { FC } from "react";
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
import { Provider } from "react-redux";
import TagManager from 'react-gtm-module'

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
    getLayout?: (page: ReactElement) => ReactNode
}

type AppPropsWithLayout = AppProps & {
    Component: NextPageWithLayout
}

const AppWrapper: FC<AppPropsWithLayout> = ({ Component, pageProps }: AppPropsWithLayout) => {
    const { store, props } = wrapper.useWrappedStore(pageProps);
    const getLayout = Component.getLayout ?? ((page) => page)
    return <>
        <Provider store={store}><App>{getLayout(<Component {...props} />)}</App></Provider>
    </>
}

const App = ({children}: any) => {
    const router = useRouter()
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(fetchCart())
        TagManager.initialize({gtmId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID as string})
    }, [])


    useEffect(() => {
        const handleRouteChange = () => {
            dispatch(clearMessages())
        }
        router.events.on('routeChangeStart', handleRouteChange)
    }, [router.events, dispatch]);
    return <>{children}</>
}
export default AppWrapper
