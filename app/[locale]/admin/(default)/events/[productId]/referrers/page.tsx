"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { useLazyGetWebAnalyticsForProductQuery } from "@store/adsSlice";
import { AnalyticsTable } from "@components/analytics-table";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { Form, Formik } from "formik";
import { SelectInput } from "@components/forms/select-input";
import SmallSpinner from "@components/small-spinner";
import { useDocumentTitle } from "usehooks-ts";
import useProduct from "@hooks/product";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  useDocumentTitle("Web Analytics");
  const [getWebAnalytics] = useLazyGetWebAnalyticsForProductQuery();
  const [data, setData] = useState();
  const { product } = useProduct(params.productId);

  const [type, setType] = useState("referrer");
  const [loading, setLoading] = useState(false);
  const { createLiveViewUrl } = useLiveViewUrl();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = (
        await getWebAnalytics({ type, product_id: params.productId })
      ).data;
      setData(data);
      setLoading(false);
    };
    load();
  }, [getWebAnalytics, params.productId, type]);
  if (!data || !product || !createLiveViewUrl) return <div>Loading...</div>;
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
        <BreadcrumbsLastItem text={`Traffic Sources for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Web Analytics"}>
        <EventTabs activeId={"analytics"} product={product} />
      </PageNameNew>
      <Formik
        initialValues={{ type }}
        onSubmit={(values) => {
          setType(values.type);
        }}
      >
        {(props) => (
          <Form>
            <div className={"flex gap-x-2 items-center"}>
              <SelectInput
                name="type"
                optionValueField={"id"}
                optionDisplayField={"name"}
                options={[
                  { id: "referrer", name: "Traffic Source" },
                  { id: "device_type", name: "Device Type" },
                  { id: "web_browser", name: "Web Browser" },
                  { id: "operating_system", name: "Operating System" },
                  { id: "city", name: "City" },
                ]}
                onChange={(e: any) => {
                  props.handleChange(e);
                  props.submitForm();
                }}
              />
            </div>
          </Form>
        )}
      </Formik>
      {!loading && <AnalyticsTable data={data} />}
      {loading && (
        <div className={"flex text-center my-4"}>
          <SmallSpinner />
        </div>
      )}
    </>
  );
}
