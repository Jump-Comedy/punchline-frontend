"use client";
import AccountSelector from "@components/account-selector";
import { PageNameNew } from "@components/page-name-new";

export default function Page() {
  return (
    <div>
      <PageNameNew title={"Change Account"} />
      <p className={"mb-4"}>Click the below button to change your account.</p>

      <AccountSelector />
    </div>
  );
}
