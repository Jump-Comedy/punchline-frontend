export default function createLiveViewUrl(url: string) {
  return `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/store/set-user-info?account_id=${localStorage.getItem("accountId")}&api_token=${localStorage.getItem("api_token")}&live_view=${url}`;
}
