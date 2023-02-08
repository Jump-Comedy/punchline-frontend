import {ReactElement} from "react";
import AdminLayout2 from "../../components/layout/admin-layout2";
import {NextPageWithLayout} from "../_app";

const Page: NextPageWithLayout = () => {
    return <p>Welcome to the admin section.</p>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout2 pageName={"Welcome"}>
            {page}
        </AdminLayout2>
    )
}