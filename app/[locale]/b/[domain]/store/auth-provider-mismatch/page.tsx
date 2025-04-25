import { PageName } from "@components/page-name";

export default function Page() {
  return (
    <>
      <PageName title={"Problem Logging In"} />
      <p className={"max-w-lg"}>
        The email you used to login is already in use. Perhaps you used the same
        email previously with a different method (Google, Facebook, manual
        account etc.)?{" "}
        <a
          className={"link"}
          href={`https://login.jumpcomedy.com/oidc/logout?federated`}
        >
          Click here to logout and try again.
        </a>
      </p>
    </>
  );
}
