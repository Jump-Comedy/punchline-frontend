import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { useEffect, useState } from "react";
import { Campaign, CampaignStatus } from "../models/models";
import { useLazyGetCampaignsQuery } from "@store/adsSlice";
import { PaginationRequest, PaginationResponse } from "@models/pagination";

export default function useCampaigns(
  { status }: { status?: CampaignStatus },
  pagination_params?: PaginationRequest,
) {
  const account = useSelector(selectAccount);
  const [getCampaigns] = useLazyGetCampaignsQuery();
  const [campaigns, setCampaigns] = useState<Campaign[]>();
  const [metadata, setMetadata] = useState<PaginationResponse>();
  const [render, setRender] = useState(1);

  useEffect(() => {
    if (!account) return;
    getCampaigns({
      account_id: account.id,
      status,
      ...pagination_params,
    }).then((r) => {
      setCampaigns(r.data?.data);
      setMetadata(r.data?.metadata);
    });
  }, [account, pagination_params, status, render]);

  return { campaigns, metadata, refetch: () => setRender((r) => r + 1) };
}
