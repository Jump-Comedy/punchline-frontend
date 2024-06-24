import BarebonesLayout from "../../../../../../components/layout/barebones-layout";
import Link from "next/link";

export default function Layout({ children }: any) {
  return (
    <BarebonesLayout>
      <div className={"p-4 flex justify-between"}>
        <Link className={"btn btn-primary btn-sm"} href={"/admin/scan-tickets"}>
          View Event List
        </Link>
        <Link className={"btn btn-primary btn-sm"} href={"/admin"}>
          View Admin Section
        </Link>
      </div>
      {children}
    </BarebonesLayout>
  );
}
