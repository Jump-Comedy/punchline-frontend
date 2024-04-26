import { headers } from "next/headers";

export default async function Page() {
  const ip = headers().get("x-forwarded-for");
  const data = getData(ip);

  return (
    <p>
      IP Address:
      {` ${ip}` || " Not found"}
      {` ${data}`}
    </p>
  );
}

async function getData(ipAddress: string | null) {
  console.log("ip address is ", ipAddress);
  return "from server";
}
