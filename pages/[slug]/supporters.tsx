import * as React from 'react'
import {ReactElement} from 'react'
import {NextPageWithLayout} from "../_app";
import {ParticipantUser} from "../../models/models";
import Head from "next/head";
import {useRouter} from "next/router";
import Link from "next/link";
import {SingleTip} from "../../components/single-tip";
import {ParticipantSocial} from "../../components/participant-social";
import StoreLayout from "../../components/layout/store-layout";
import {isParticipantUser} from "../../guards/isParticipantUser";
import {get} from "../../utils/fetch";

type PageProps = {
    participantUser?: ParticipantUser
}

const Page: NextPageWithLayout<PageProps> = ({participantUser}: PageProps) => {
    const router = useRouter()
    if (!participantUser || !participantUser.user) {
        return <>404</>
    }
    if (router.isFallback) return <>Loading...</>

    return <>
        <Head>
            <title>{participantUser.name}&#39;s Supporters</title>
        </Head>
        <div className={"flex flex-col"}>
            <div className={"grow"}>
                <h1 className="text-5xl font-bold">{participantUser.name}</h1>
                <ParticipantSocial participant={participantUser}/>
            </div>
            <div className={"grow"}>
                {participantUser.user.tips.length === 0 &&
                    <div>Nobody has supported {participantUser.name} yet. <Link className={"btn btn-link"}
                                                                                href={`/${participantUser.slug}`}>Be the
                        first!</Link></div>}
                {participantUser.user.tips.length !== 0 && <div className="grow stats shadow mb-10">
                    <div className="stat">
                        <div className="stat-title">Total Supporters</div>
                        <div className="stat-value">{participantUser.user.tips.length}</div>
                    </div>
                </div>}
            </div>
            <div className={"grow"}>
                {participantUser.user.tips.map((t, i) => <SingleTip key={i} tip={t}/>)}
            </div>
        </div>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout>
        <div
            className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">{page}</div>
    </StoreLayout>
}

export async function getStaticPaths() {
    const slugs = (await get(`/seo/slugs`)).filter((s: any) => s.type === 'participant')
    const shape = slugs.map((s: any) => ({params: {slug: s.name}}))
    return {
        paths: shape,
        fallback: true
    }
}

export async function getStaticProps(context: any) {
    const slugEntity = await get(`/seo/slugs/${context.params.slug}`);
    if (isParticipantUser(slugEntity)) {
        return {
            props: {participantUser: slugEntity},
        }
    } else {
        return {props: {participantUser: {}}}
    }
}