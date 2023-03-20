import {ReactElement} from 'react'
import StoreLayout from "../../components/layout/store-layout";
import {NextPageWithLayout} from "../_app";
import {get} from "./index";
import {ParticipantUser, TipTransfer} from "../../models/models";
import Head from "next/head";
import * as React from "react";
import {useRouter} from "next/router";
import {isParticipantUser} from "../../guards/isParticipantUser";
import Link from "next/link";

type PageProps = {
    transfers: TipTransfer[]
    participantUser?: ParticipantUser
}

const Page: NextPageWithLayout<PageProps> = ({transfers, participantUser}: PageProps) => {
    const router = useRouter()
    const getName = (t: TipTransfer) => {
        return t.name ? t.name : 'Anonymous'
    }
    const getMessage = (t: TipTransfer) => {
        return `${getName(t)} bought ${t.tipItemCount} ${t.tipItemCount === 1 ? 'drink' : 'drinks'} ${t.note ? ` and said ${t.note}` : ''}`
    }

    if (!participantUser) {
        return <>404</>
    }
    if (router.isFallback) return <>Loading...</>

    return <>
        <Head>
            <title>{participantUser.name}&#39;s Supporters</title>
        </Head>
        {transfers.length === 0 && <div>Nobody has supported {participantUser.name} yet. <Link className={"btn btn-link"} href={`/${participantUser.slug}`}>Be the first!</Link></div>}
        {transfers.length !== 0 && <div className="stats shadow mb-10">
            <div className="stat">
                <div className="stat-title">Total Supporters</div>
                <div className="stat-value">{transfers.length}</div>
            </div>
        </div>}
        {transfers.map((t, i) => <div key={i} className="chat chat-start">
                <div className="chat-image avatar">
                    <div className="w-10 rounded-full">
                        <img src="https://cdn-icons-png.flaticon.com/512/2368/2368227.png"/>
                    </div>
                </div>
                <div className="chat-header">
                    {getName(t)}
                </div>
                <div className="chat-bubble">{getMessage(t)}</div>
            </div>)}</>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">{page}</div></StoreLayout>
}

export async function getStaticPaths() {
    const slugs = (await get(`/seo/slugs`)).filter( (s: any) => s.type === 'participant')
    const shape = slugs.map( (s: any) => ({params: {slug: s.name}} ))
    return {
        paths: shape,
        fallback: true
    }
}

export async function getStaticProps(context: any) {
    const slugEntity = await get(`/seo/slugs/${context.params.slug}`);
    if (isParticipantUser(slugEntity)) {
        let transfers = await get(`/admin/c/stripe/tip/${context.params.slug}/transfers`)
        return {
            props: { transfers, participantUser: slugEntity },
        }
    } else {
        return { props: { transfers: [] } }
    }
}