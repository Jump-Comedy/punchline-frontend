"use client";
import { useSelector } from "react-redux";
import { selectAdmin, setAdmin } from "../store/user-slice";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../store/store";
import { useRouter, useSearchParams } from "next/navigation";
import { User } from "@medusajs/medusa";
import { AccountPrivilegesBare, AuthError } from "../models/models";
import { selectAccount, setAccount } from "../store/account-slice";
import _ from "lodash";
import { usePostHog } from "posthog-js/react";
import {
  useGetAdminUserByTokenMutation,
  useLazyGetAccountQuery,
} from "@store/apiSlice";
export const ROLE_ADMIN = "admin";
import jwt from "jsonwebtoken";

export function isAdminUser(obj: User | AuthError | undefined): obj is User {
  return obj !== undefined && (obj as User).api_token !== undefined;
}

type UseAdminUserProps = {
  redirectIfLoggedOut: boolean;
};

export enum Privileges {
  FULL = "full",
  SCANNER = "scanner",
  MANAGER = "manager",
  COMIC_PROFILE = "comic-profile",
}

export function useAdminUser(
  { redirectIfLoggedOut }: UseAdminUserProps = { redirectIfLoggedOut: true },
) {
  const adminUser = useSelector(selectAdmin);
  const [picture, setPicture] = useState<string | undefined>();
  const [roles, setRoles] = useState<string[]>([]);
  const [accountPrivileges, setAccountPrivileges] = useState<
    AccountPrivilegesBare[]
  >([]);
  const [getAdminUserByToken] = useGetAdminUserByTokenMutation();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const account = useSelector(selectAccount);
  const [getAccount] = useLazyGetAccountQuery();
  const posthog = usePostHog();
  const token_in_query_string = useSearchParams().get("token");
  const account_id_query_string = useSearchParams().get("account_id");
  useEffect(() => {
    const switchAccount = async (account_id: string) => {
      const account = await getAccount(account_id).unwrap();
      await dispatch(setAccount(account));
    };
    if (account_id_query_string) {
      localStorage.setItem("accountId", account_id_query_string);
      switchAccount(account_id_query_string);
    }
    const load = async () => {
      console.log("Loading admin user ", token_in_query_string);
      const token = token_in_query_string
        ? token_in_query_string
        : (localStorage.getItem("api_token") as string);
      let user;
      if (token) {
        try {
          console.log("Getting admin user by token ", token);
          user = await getAdminUserByToken(token).unwrap();
          const decoded = jwt.decode(token) as { is_spoofed: boolean };
          console.log("Decoded token ", decoded);
          if (decoded?.is_spoofed) {
            user = { ...user, api_token: token } as unknown as User;
          }
        } catch (e) {
          // ignore
        }
      }

      if (token_in_query_string) {
        const url = new URL(window.location.href);
        url.searchParams.delete("token");

        // url.search will be empty string '' if no params remain
        router.replace(url.pathname + url.search);
      }

      if (user) {
        dispatch(setAdmin({ ...user, api_token: token }));
        setLoggedInFields(user);
        posthog.identify(
          user.id, // Replace 'distinct_id' with your user's unique identifier
          { email: user.email, name: user.first_name + " " + user.last_name }, // optional: set additional user properties
        );
      } else if (redirectIfLoggedOut) {
        router.push(`${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/live/logged-out`);
      }
    };
    if (!adminUser) {
      load();
    } else if (isAdminUser(adminUser)) {
      posthog.identify(
        adminUser.id, // Replace 'distinct_id' with your user's unique identifier
        {
          email: adminUser.email,
          name: adminUser.first_name + " " + adminUser.last_name,
        }, // optional: set additional user properties
      );
      setLoggedInFields(adminUser);
    } else {
      console.log("Not logged in and not admin");
    }
  }, [adminUser, account_id_query_string]);

  const setLoggedInFields = (adminUser: User) => {
    let picture =
      "https://images.unsplash.com/photo-1586374579358-9d19d632b6df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80";
    const profile = adminUser.metadata?.profile as any;
    if (profile && profile.picture) {
      picture = profile.picture;
    }
    const rolesNamespace = "https://mycomedytickets.com/roles";
    if (profile && profile[rolesNamespace]) {
      setRoles(profile[rolesNamespace]);
    }

    const access = adminUser.metadata?.access as any;
    if (access?.accountPrivileges) {
      setAccountPrivileges(access.accountPrivileges);
    }

    setPicture(picture);
  };

  const hasRole = (role: string | string[] | undefined) => {
    if (!role) return false;
    if (Array.isArray(role)) {
      return role.some((r) => roles.includes(r));
    } else {
      return roles.includes(role);
    }
  };

  const hasFullPrivilege = () => {
    const privileges = accountPrivileges
      .filter((ap) => ap.accountId === account?.id)
      .flatMap((ap) => ap.privileges)
      .flat();
    return privileges.some((p) => p === "full");
  };

  const hasPrivilege = (requiredPrivileges?: string[]) => {
    if (!requiredPrivileges) return false;
    const privileges = accountPrivileges
      .filter((ap) => ap.accountId === account?.id)
      .flatMap((ap) => ap.privileges)
      .flat();
    const hasFull = privileges.some((p) => p === "full");
    return (
      hasFull || _.intersection(privileges, requiredPrivileges).length !== 0
    );
  };

  return {
    loggedIn: adminUser !== undefined,
    apiToken: adminUser?.api_token,
    email: adminUser?.email,
    id: adminUser?.id,
    participant: adminUser?.participant,
    picture,
    hasRole,
    hasPrivilege,
    hasFullPrivilege,
  };
}
