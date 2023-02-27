import {useEffect, useState} from "react";
import flagsmith from "flagsmith";

export function useFeatureFlag(key: string) {

    const [flagValue, setFlagValue] = useState<boolean>(false)
    useEffect(() => {
        const load = async () => {
            // TODO: Load once per app load
            await flagsmith.init({
                environmentID: process.env.NEXT_PUBLIC_FLAGSMITH_ENV_ID as string
            });
            setFlagValue(flagsmith.hasFeature(key))
        }
        load()
    }, [flagValue, key])

    return {flagValue}


}