"use client";
import {useSelector} from "react-redux";
import {selectAdmin, setAdmin} from "../store/user-slice";
import {useEffect, useState} from "react";
import {useLazyGetAdminUserQuery} from "../store/apiSlice";
import {useAppDispatch} from "../store/store";
import {useRouter} from "next/navigation";
import {User} from "@medusajs/medusa";
import {AuthError} from "../models/models";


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
export function useAdminUser({redirectIfLoggedOut}: UseAdminUserProps = {redirectIfLoggedOut: true}) {
    const adminUser = useSelector(selectAdmin)
    const [loggedIn, setLoggedIn] = useState(false)
    const [apiToken, setApiToken] = useState<string | undefined>()
    const [picture, setPicture] = useState<string | undefined>()
    const [email, setEmail] = useState<string>()
    const [roles, setRoles] = useState<string[]>([])
    const [permissions, setPermissions] = useState<string[]>([])
    const [getAdminUser] = useLazyGetAdminUserQuery()
    const dispatch = useAppDispatch();
    const router = useRouter()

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
        if (profile[rolesNamespace]) {
            setRoles(profile[rolesNamespace])
        }

        const permissionsNamespace = "permissions"
        const access = adminUser.metadata?.access as any
        if (access && access[permissionsNamespace]) {
            setPermissions(access[permissionsNamespace])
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

    const hasPermission = (permission: string | string[] | undefined) => {
        if (!permission) return false
        if (Array.isArray(permission)) {
            return permission.some(p => permissions.includes(p))
        } else {
            return permissions.includes(permission)
        }
    }

    return {loggedIn, apiToken, email, picture, hasRole, hasPermission}
}