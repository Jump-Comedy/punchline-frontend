import FacebookLogin from "./vendors/facebook-login";
import React from "react";

type ConnectAdPlatformsProps = {
  onFacebookSuccess: (authResponse: any) => void;
  onFacebookError?: () => void;
};

export default function ConnectAdPlatforms({
  onFacebookSuccess,
  onFacebookError,
}: ConnectAdPlatformsProps) {
  return (
    <>
      <FacebookLogin
        state={{}}
        appId={process.env.NEXT_PUBLIC_FACEBOOK_APP_ID as string}
        onSuccess={onFacebookSuccess}
        onError={onFacebookError}
      />
    </>
  );
}
