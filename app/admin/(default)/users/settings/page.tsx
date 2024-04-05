"use client";
import { useAdminUser } from "../../../../../hooks/admin-user";
import { PageName } from "../../../../../components/page-name";

export default function Page() {
  const adminUser = useAdminUser();

  if (!adminUser) return <div></div>;

  return (
    <div>
      <PageName title={"User Settings"} />
      Logged in as {adminUser.email}
    </div>
  );
}
