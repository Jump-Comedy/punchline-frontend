"use client";
import Script from "next/script";

export default function Page() {
  const handle = () => {
    // @ts-ignore
    FB.login(
        // @ts-ignore
        function (response) {
        if (response.authResponse) {
          console.log(
            "User is logged in and granted permission!",
            response.authResponse,
          );
          // You can now post events to Facebook using the Facebook Graph API
          // Use the 'response.authResponse.accessToken' to make API requests
        } else {
          console.log("User cancelled login or did not fully authorize.");
        }
      },
      {
        scope:
          "business_management, ads_management, ads_read, pages_manage_engagement,pages_manage_posts, pages_read_engagement,pages_read_user_content",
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
                                            appId            : '1644936312576593',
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

      <button onClick={handle}>hi there</button>
    </>
  );
}
