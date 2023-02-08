import {ReactElement} from "react";
import AdminLayout from "../../components/layout/admin-layout";
import {NextPageWithLayout} from "../_app";

const Page: NextPageWithLayout = () => {
    return <p>Welcome to the admin section.</p>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Welcome"}>
            {page}
        </AdminLayout>
    )
}