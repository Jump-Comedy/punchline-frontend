"use client";
import Script from "next/script";
type FacebookLoginProps = {
  appId: string;
  onSuccess: (authResponse: any) => void;
  onError?: (response: any) => void;
  state: any;
};
export default function FacebookLogin({
  appId,
  onSuccess,
  onError,
  state,
}: FacebookLoginProps) {
  const handle = () => {
    // @ts-ignore
    FB.login(
      // @ts-ignore
      function (response) {
        if (response.authResponse) {
          onSuccess(response.authResponse);
        } else {
          if (onError) {
            onError(response);
          }
          console.log(
            "User cancelled login or did not fully authorize. ",
            response,
          );
        }
      },
      {
        config_id: process.env.NEXT_PUBLIC_FACEBOOK_LOGIN_SYSTEM_USER_CONFIG_ID,
        response_type: "code",
        override_default_response_type: true,
      },
    );
  };
  // @ts-ignore
  return (
    <>
      <Script id={"facebook-init"} strategy={"afterInteractive"}>
        {`
        window.fbAsyncInit = function() {
                                        FB.init({
                                            appId            : '${appId}',
                                            xfbml            : true,
                                            version          : 'v18.0'
                                        });
                                    };
        `}
      </Script>
      <Script
        id={"facebook-sdk"}
        async
        defer
        crossOrigin="anonymous"
        src="https://connect.facebook.net/en_US/sdk.js"
      ></Script>

      <button className={"btn btn-primary"} onClick={handle}>
        Connect to Facebook
      </button>
    </>
  );
}
