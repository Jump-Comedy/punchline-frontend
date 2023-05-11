import ListSharedBorder from "../../../components/list-shared-border";

export default async function Page() {
    const features = await getData()
    return <>
        <ListSharedBorder items={features}/>
    </>

}

import features from '../../../data/features'
import {Metadata} from "next";
const getData = async (): Promise<{title: string, description: string}[]> => {
    return features
}

export const metadata: Metadata = {
    title: 'Features | My Comedy Tickets',
    description: 'Features for comics, organizers, promoters and club owners.'
};