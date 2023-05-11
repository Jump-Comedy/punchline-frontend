import ListSharedBorder from "../../../components/list-shared-border";

export default async function Page() {
    const features = await getData()
    return <>
        <ListSharedBorder items={features}/>
    </>

}

import features from '../../../data/features'
export const getData = async (): Promise<{title: string, description: string}[]> => {
    return features
}