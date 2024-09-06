import Tabs, { Tab } from "@components/tabs";

export default function MetaAdSetTabs({
  activeId,
  adPlatformCampaignId,
  metaAdSetId,
}: {
  activeId: string;
  adPlatformCampaignId: string;
  metaAdSetId: string;
}) {
  const tabs: Tab[] = [
    {
      id: "targeting",
      href: `/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}/ad-sets/${metaAdSetId}/targeting`,
      name: "Targeting",
    },
    {
      id: "ad-set-details",
      href: `/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}/ad-sets/${metaAdSetId}/ad-set-details`,
      name: "Ad Set Details",
    },
    {
      id: "ads",
      href: `/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}/ad-sets/${metaAdSetId}/ads`,
      name: "Ads",
    },
    {
      id: "create-ad",
      href: `/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}/ad-sets/${metaAdSetId}/create-ad`,
      name: "Create Ad",
    },
  ];
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
