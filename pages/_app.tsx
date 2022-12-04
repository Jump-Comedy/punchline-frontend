import '../styles/globals.css'
import type {AppProps} from 'next/app'
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import {useAppDispatch, wrapper} from "../store/store";
import {fetchCart} from "../store/cart-slice";

function App({ Component, pageProps }: AppProps) {
    const dispatch = useAppDispatch();
    dispatch(fetchCart())
    return <Component {...pageProps} />
}
export default wrapper.withRedux(App);
