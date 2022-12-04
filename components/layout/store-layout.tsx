import * as React from 'react';
import StoreNav from "../store-nav";
import StoreAppBar from "../../pages/store/components/store-app-bar";


export default function StoreLayout({ children }) {
    return (
        <>
            <StoreAppBar/>
            <StoreNav/>
                        { children }
                    </>

    );
}

