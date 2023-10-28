import {Survey} from "../../../../models/models";
import {get} from "../../../../utils/fetch";
import SurveyForm from "../../../../components/survey-form";
import {Metadata} from "next";

export default async function Page({params}: any) {
    const survey = await getData(params.surveyId)
    return <SurveyForm survey={survey}/>
}

async function getData(surveyId: string): Promise<Survey> {
    const surveyData: {data: Survey} = await get(`/store/c/surveys/${surveyId}`)
    return surveyData.data
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
    const surveyData: {data: Survey} = await get(`/store/c/surveys/${params.surveyId}`)
    return {
        title: surveyData.data.title,
        description: surveyData.data.introText,
        openGraph: {
            title: surveyData.data.title,
            description: surveyData.data.introText,
            type: "website",
            url: `${process.env.STORE_URL}/surveys/${surveyData.data.id}`,
        },
        keywords: ["comedy", "shows", "survey"]
    }
}