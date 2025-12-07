"use client";;
import { use } from "react";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import { PageNameNew } from "@components/page-name-new";
import { PaymentDestinationDisplay } from "@components/PaymentDestinationDisplay";
import useLiveViewUrl from "@hooks/create-liveview-url";
import useProduct from "@hooks/product";

export default function Page(props: any) {
  const params = use(props.params);
  const { product } = useProduct(params.productId);
  const { createLiveViewUrl } = useLiveViewUrl();
  if (!product || !createLiveViewUrl) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLink
          href={createLiveViewUrl(`/live/admin/products/${product.id}/edit`)}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Manage Payments for ${product.title}`} />
      </BreadcrumbsWrapper>

      <div>
        <PageNameNew title={"Payout Destinations"} />
      </div>
      <PaymentDestinationDisplay productId={params.productId} />
    </>
  );
}
