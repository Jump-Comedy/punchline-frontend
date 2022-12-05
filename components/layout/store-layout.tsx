import * as React from 'react';
import StoreNav from "../store-nav";
import StoreAppBar from "../../pages/store/components/store-app-bar";
import {ReactNode} from "react";

interface StoreProps {
    children: ReactNode
}
export default function StoreLayout({ children }: StoreProps) {
    return (
        <>
            <StoreAppBar/>
            <StoreNav/>
                        { children }
                    </>

    );
}

