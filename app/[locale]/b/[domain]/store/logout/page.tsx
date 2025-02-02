"use client";
import { PageName } from "@components/page-name";
import useLogoutAdminUser from "@hooks/logout-admin-user";
import { useEffect } from "react";

export default function Page() {
  const { logout } = useLogoutAdminUser();
  useEffect(() => {
    if (logout) logout();
  }, [logout]);
  return (
    <>
      <PageName title={"Logging out..."} />
      <p className={"max-w-lg"}>You are being logged out...</p>
    </>
  );
}
