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
    const redirect_uri = `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/public/facebook-login-redirect`;
    console.log("redirect uri ", redirect_uri);
    // @ts-ignore
    FB.login(
      // @ts-ignore
      function (response) {
        if (response.authResponse) {
          console.log(
            "User is logged in and granted permission!",
            response.authResponse,
          );
          onSuccess(response.authResponse);
          // You can now post events to Facebook using the Facebook Graph API
          // Use the 'response.authResponse.accessToken' to make API requests
        } else {
          if (onError) {
            onError(response);
          }
          console.log("User cancelled login or did not fully authorize.");
        }
      },
      {
        config_id: "388731807370513",
        response_type: "code",
        override_default_response_type: true,
        state: encodeURIComponent(JSON.stringify({ ...state, redirect_uri })),
        redirect_uri: encodeURIComponent(
          "https://amplify.jumpcomedy.com/public/facebook-login-redirect/",
        ),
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
