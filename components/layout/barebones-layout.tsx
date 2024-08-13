"use client";
import { useAdminUser } from "@hooks/admin-user";
import { useEffect } from "react";
import { initializeAccounts } from "@store/account-slice";
import { useAppDispatch } from "@store/store";

export default function BarebonesLayout({ children }: any) {
  const { loggedIn } = useAdminUser();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!loggedIn) return;
    dispatch(initializeAccounts());
  }, [loggedIn, dispatch]);
  if (!loggedIn) return null; // to avoid server render not matching client render
  return <div>{loggedIn && <>{children}</>}</div>;
}
