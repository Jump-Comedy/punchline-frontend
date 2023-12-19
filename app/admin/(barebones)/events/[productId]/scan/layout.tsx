import RootLayout from "../../../../../layout";
import BarebonesLayout from "../../../../../../components/layout/barebones-layout";
import LinkButton from "../../../../../../components/forms/link-button";


export default function Layout({children}: any) {
    return <RootLayout>
        <BarebonesLayout>
            <div className={"p-4 flex justify-between"}>
                <LinkButton href={"/admin/events/upcoming"}>View Event List</LinkButton>
                <LinkButton href={"/admin"}>View Admin Section</LinkButton>
            </div>
            {children}
        </BarebonesLayout>

    </RootLayout>
}
