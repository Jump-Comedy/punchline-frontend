import BarebonesLayout from "../../../../components/layout/barebones-layout";
import RootLayout from "../../../layout";

export default function Layout({children}: any) {
    return <RootLayout>
        <BarebonesLayout>
            <div className={"m-10"}>{children}</div>
        </BarebonesLayout>

    </RootLayout>
}