"use client";
import {useStoreUser} from "../../../../hooks/store-user";

export default function Page() {

    const {customer, picture} = useStoreUser()
    return <div className="card card-side bg-base-100 shadow-xl p-10">
        <figure><img src={picture} alt={customer?.first_name}/></figure>
        <div className="card-body">
            <h2 className="card-title">{customer?.first_name} {customer?.last_name}</h2>
            <p>{customer?.email}</p>
        </div>
    </div>
}
