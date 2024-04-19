import Tabs, { Tab } from "@components/tabs";

export default function MetaCampaignTabs({
  activeId,
  adPlatformCampaignId,
}: {
  activeId: string;
  adPlatformCampaignId: number;
}) {
  const tabs: Tab[] = [
    {
      id: "ad-sets",
      href: `/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}/ad-sets`,
      name: "Ad Sets",
    },
    {
      id: "campaign-details",
      href: `/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}/campaign-details`,
      name: "Campaign Details",
    },
  ];
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
