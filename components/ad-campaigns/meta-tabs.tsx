import Tabs, { Tab } from "@components/tabs";

export default function MetaTabs({
  activeId,
  adPlatformCampaignId,
  metaAdSetId,
}: {
  activeId: string;
  adPlatformCampaignId: number;
  metaAdSetId?: string;
}) {
  const tabs: Tab[] = [
    {
      id: "campaign-details",
      href: `/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}`,
      name: "Campaign Details",
    },
    {
      id: "ad-sets",
      href: `/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}/ad-sets`,
      name: "Ad Sets & Ads",
    },
  ];
  if (metaAdSetId) {
    tabs.push({
      id: "ad-creative",
      href: `/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}/ad-sets/${metaAdSetId}/create-ad`,
      name: "Create Ad",
    });
  }

  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
