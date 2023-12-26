"use client"
import Link from "next/link";
import CampaignSteps from "../../../../../../components/campaign-steps";
import useTemplates from "../../../../../../hooks/templates";
import {useEffect, useState} from "react";
import {Template} from "../../../../../../models/models";
import Image from "next/image";


export default function Page() {

    const {templates: allTemplates} = useTemplates('campaign-template')
    const [showCustom, setShowCustom] = useState(true)
    const [templates, setTemplates] = useState<Template[]>()
    useEffect(() => {
        if (!allTemplates) return
        if (showCustom) {
            setTemplates(allTemplates.filter(t => t.account !== null))
        } else {
            setTemplates(allTemplates.filter(t => t.account === null))
        }

    }, [allTemplates, showCustom])

    if (!templates) return <div>Loading...</div>
    return <>
        <CampaignSteps step={1}/>
        <div className="join my-4">
            <button className={`join-item btn btn-outline ${showCustom ? 'btn-primary' : ''}`} onClick={() => setShowCustom(true)}>My Templates</button>
            <button className={`join-item btn btn-outline ${showCustom ? '' : 'btn-primary'}`} onClick={() => setShowCustom(false)}>Pre-Built Templates</button>
        </div>
        <div className={"flex flex-wrap gap-6 mt-2"}>

            {showCustom && <div className="card w-96 bg-base-100 shadow-xl">
            <figure><Image height={281} width={500}  src="https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" alt="Start from Scratch" /></figure>
            <div className="card-body">
                <h2 className="card-title">Start from Scratch</h2>
                <p>Start from a blank slate.</p>
                <div className="card-actions justify-end">
                    <Link className={"btn btn-primary"} href={"/admin/marketing/campaigns/email-builder"}>Select</Link>
                </div>
            </div>
        </div>}

        {templates.map(t => <div key={t.id}>
            <div className="card w-96 bg-base-100 shadow-xl">
                <figure><Image width={800} height={467} src="https://images.unsplash.com/photo-1600132806370-bf17e65e942f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Start from Scratch" /></figure>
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
