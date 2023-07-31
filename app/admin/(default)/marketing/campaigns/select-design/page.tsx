"use client"
import Link from "next/link";
import {useGetTemplatesQuery} from "../../../../../../store/apiSlice";
import CampaignSteps from "../../../../../../components/campaign-steps";

export default function Page() {

    const {data: templates} = useGetTemplatesQuery("campaign-template")

    if (!templates) return <div>Loading...</div>
    return <>
        <CampaignSteps step={1}/>
        <div className={"flex flex-wrap gap-6 mt-2"}>

        <div className="card w-96 bg-base-100 shadow-xl">
            <figure><img src="https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" alt="Start from Scratch" /></figure>
            <div className="card-body">
                <h2 className="card-title">Start from Scratch</h2>
                <p>Start from a blank slate.</p>
                <div className="card-actions justify-end">
                    <Link className={"btn btn-primary"} href={"/admin/marketing/campaigns/email-builder"}>Select</Link>
                </div>
            </div>
        </div>

        {templates.map(t => <div key={t.id}>
            <div className="card w-96 bg-base-100 shadow-xl">
                <figure><img src="https://images.unsplash.com/photo-1600132806370-bf17e65e942f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Start from Scratch" /></figure>
                <div className="card-body">
                    <h2 className="card-title">{t.name}</h2>
                    <p>Start from a template.</p>
                    <div className="card-actions justify-end">
                        <Link className="btn btn-primary" href={`/admin/marketing/campaigns/email-builder?templateId=${t.id}`}>Select</Link>
                    </div>
                </div>
            </div>

        </div>)}
    </div></>


}