import {useEffect, useState} from "react";
import flagsmith from "flagsmith";
flagsmith.init({
    environmentID: process.env.NEXT_PUBLIC_FLAGSMITH_ENV_ID as string
});
export function useFeatureFlag(key: string) {

    const [flagValue, setFlagValue] = useState<boolean | undefined>()
    useEffect(() => {
        setFlagValue(flagsmith.hasFeature(key))
    }, [])

    return {flagValue}


}