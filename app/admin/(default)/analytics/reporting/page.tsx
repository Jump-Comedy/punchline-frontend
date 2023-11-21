import {PageNameNew} from "../../../../../components/page-name-new";
import Link from "next/link";

export default function Page() {

    return <>
        <PageNameNew title={"Reporting"}/>

        <Link className={"btn btn-primary"} href={"/admin/analytics/reporting/revenue"}>Revenue Reporting</Link>

    </>
}