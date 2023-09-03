"use client"
import RootLayout from "../../../layout";
import BarebonesLayout from "../../../../components/layout/barebones-layout";
import LinkButton from "../../../../components/forms/link-button";
import AccountSelector from "../../../../components/account-selector";
import {useAppDispatch} from "../../../../store/store";
import {useEffect} from "react";
import {initializeAccounts} from "../../../../store/account-slice";
import {useAdminUser} from "../../../../hooks/admin-user";


export default function Layout({children}: any) {
    const dispatch = useAppDispatch()
    const {loggedIn} = useAdminUser()

    useEffect(() => {
        if (!loggedIn) return;
        dispatch(initializeAccounts())
    }, [loggedIn])

    return <RootLayout>
        <BarebonesLayout>
            <AccountSelector/>

            <div className={"p-4 flex justify-between"}>
                <LinkButton href={"/admin/scan"}>View Event List</LinkButton>
                <LinkButton href={"/admin"}>View Admin Section</LinkButton>
            </div>
            {children}
        </BarebonesLayout>

    </RootLayout>
}