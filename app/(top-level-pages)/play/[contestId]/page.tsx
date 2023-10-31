import {get} from "../../../../utils/fetch";
import Contest from "../../../../components/contest";

export default async function Page({params}: any) {

    const contest = await getData(params.contestId)

    return <div className={"sm:px-40"}>
        <Contest values={ {...contest}  }/>
    </div>
}

async function getData(contestId: string) {
    const x = (await get(`/store/contests/${contestId}`)).data
    console.log('x is ', x)
    return x
}