"use client";
import {useSelector} from "react-redux";
import {selectAdmin, setAdmin} from "../store/user-slice";
import {useEffect, useState} from "react";
import {useLazyGetAdminUserQuery} from "../store/apiSlice";
import {useAppDispatch} from "../store/store";
import {useRouter} from "next/navigation";
import {User} from "@medusajs/medusa";
import {AccountPrivilegesBare, AuthError} from "../models/models";
import {selectAccount} from "../store/account-slice";
import _ from "lodash";


export const ROLE_ADMIN = "admin"
export const ROLE_ORGANIZER = "organizer"
export const ROLE_COMIC = "comic"
export const ROLE_CLUB_MANAGER = "club-manager"

export function isAdminUser(obj: User | AuthError | undefined): obj is User {
    return obj !== undefined && (obj as User).api_token !== undefined;
}

type UseAdminUserProps = {
    redirectIfLoggedOut: boolean
}

export enum Privileges {
    FULL = "full",
    SCANNER = "scanner",
}

export function useAdminUser({redirectIfLoggedOut}: UseAdminUserProps = {redirectIfLoggedOut: true}) {
    const adminUser = useSelector(selectAdmin)
    const [loggedIn, setLoggedIn] = useState(false)
    const [apiToken, setApiToken] = useState<string | undefined>()
    const [picture, setPicture] = useState<string | undefined>()
    const [email, setEmail] = useState<string>()
    const [roles, setRoles] = useState<string[]>([])
    const [accountPrivileges, setAccountPrivileges] = useState<AccountPrivilegesBare[]>([])
    const [getAdminUser] = useLazyGetAdminUserQuery()
    const dispatch = useAppDispatch();
    const router = useRouter()
    const account = useSelector(selectAccount)

    useEffect(() => {
        const load = async () => {
            const { data, isError } = await getAdminUser()
            if (!isError && isAdminUser(data)) {
                await dispatch(setAdmin(data))
                setLoggedInFields(data)
            } else if (redirectIfLoggedOut) {
                router.push("/admin/not-logged-in")
            }
        }
        if (!loggedIn) {
            load()
        } else if (isAdminUser(adminUser)) {
            setLoggedInFields(adminUser)
        } else {
            console.log("Not logged in and not admin")
        }
    }, [loggedIn])

    const setLoggedInFields = (adminUser: User) => {
        setLoggedIn(true)
        setApiToken(adminUser.api_token)
        setEmail(adminUser.email)
        let picture = 'https://images.unsplash.com/photo-1586374579358-9d19d632b6df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80'
        const profile = adminUser.metadata?.profile as any
        if (profile && profile.picture) {
            picture = profile.picture;
        }
        const rolesNamespace = 'https://mycomedytickets.com/roles';
        if (profile && profile[rolesNamespace]) {
            setRoles(profile[rolesNamespace])
        }

        const access = adminUser.metadata?.access as any
        if (access?.accountPrivileges) {
            setAccountPrivileges(access.accountPrivileges)
        }

        setPicture(picture)
    }

    const hasRole = (role: string | string[] | undefined) => {
        if (!role) return false
        if (Array.isArray(role)) {
            return role.some(r => roles.includes(r))
        } else {
            return roles.includes(role)
        }
    }

    const hasFullPrivilege = () => {
        const privileges = accountPrivileges.filter(ap => ap.accountId === account?.id).flatMap(ap => ap.privileges).flat()
        return privileges.some(p => p === 'full')
    }

    const hasPrivilege = (requiredPrivileges?: string[]) => {
        if (!requiredPrivileges) return false
        const privileges = accountPrivileges.filter(ap => ap.accountId === account?.id).flatMap(ap => ap.privileges).flat()
        const hasFull = privileges.some(p => p === 'full')
        return hasFull || _.intersection(privileges, requiredPrivileges).length !== 0
    }

    return {loggedIn, apiToken, email, picture, hasRole, hasPrivilege, hasFullPrivilege}
}