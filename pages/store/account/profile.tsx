import {ReactElement} from 'react'
import {NextPageWithLayout} from "../../_app";
import StoreLayout from "../../../components/layout/store-layout";
import {useStoreUser} from "../../../hooks/store-user";

const Page: NextPageWithLayout = () => {

    const {customer, picture} = useStoreUser()
    return <div className="card card-side bg-base-100 shadow-xl p-10">
        <figure><img src={picture} alt={customer?.first_name}/></figure>
        <div className="card-body">
            <h2 className="card-title">{customer?.first_name} {customer?.last_name}</h2>
            <p>{customer?.email}</p>
        </div>
    </div>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">{page}</div></StoreLayout>
}