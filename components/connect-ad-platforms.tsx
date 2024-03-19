import FacebookLogin from "./vendors/facebook-login";
import React from "react";

export default function ConnectAdPlatforms() {

    const onFacebookSuccess = (authResponse: any) => {
        console.log(authResponse)
    }

    const onFacebookError = (response: any) => {
        console.log(response)
    }

    return <><p className={"mb-4"}>You must have at least one ad platform connected.</p>
        <FacebookLogin appId={process.env.NEXT_PUBLIC_FACEBOOK_APP_ID as string} onSuccess={onFacebookSuccess}
                       onError={onFacebookError}/></>

}
