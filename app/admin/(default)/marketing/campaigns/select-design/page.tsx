"use client";
import Link from "next/link";
import CampaignSteps from "@components/campaign-steps";
import useTemplates from "@hooks/templates";
import { useEffect, useState } from "react";
import { EventListFilterTypes, Template } from "@models/models";
import Image from "next/image";
import useProductsToManage from "@hooks/products-to-manage";
import { Form, Formik } from "formik";
import { SelectInput } from "@components/forms/select-input";
import { useRouter } from "next/navigation";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

enum TabType {
  PRODUCT = "product",
  CUSTOM = "custom",
  PREDEFINED = "predefined",
}
export default function Page() {
  const router = useRouter();
  const products = useProductsToManage(EventListFilterTypes.SHOW_UPCOMING);
  const { templates: allTemplates } = useTemplates("campaign-template");
  const [tabType, setTabType] = useState<TabType>();
  const [templates, setTemplates] = useState<Template[]>([]);
  useEffect(() => {
    if (!allTemplates) return;
    if (tabType === TabType.CUSTOM) {
      setTemplates(allTemplates.filter((t) => t.account !== null));
    } else if (tabType === TabType.PREDEFINED) {
      setTemplates(allTemplates.filter((t) => t.account === null));
    }
  }, [allTemplates, tabType]);

  useEffect(() => {
    if (!products) return;
    if (products.length) {
      setTabType(TabType.PRODUCT);
    } else {
      setTabType(TabType.CUSTOM);
    }
  }, [products]);
  if (!products || !templates) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/campaigns"} text={"Manage Campaigns"} />
        <BreadcrumbsLastItem text={"Select Design"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Select Design"} />
      <CampaignSteps step={1} />
      <div className="join my-4">
        {products.length > 0 && (
          <button
            className={`join-item btn btn-outline ${tabType === TabType.PRODUCT ? "btn-primary" : ""}`}
            onClick={() => setTabType(TabType.PRODUCT)}
          >
            Create from Event
          </button>
        )}
        <button
          className={`join-item btn btn-outline ${tabType === TabType.CUSTOM ? "btn-primary" : ""}`}
          onClick={() => setTabType(TabType.CUSTOM)}
        >
          My Templates
        </button>
        <button
          className={`join-item btn btn-outline ${tabType === TabType.PREDEFINED ? "btn-primary" : ""}`}
          onClick={() => setTabType(TabType.PREDEFINED)}
        >
          Pre-Built Templates
        </button>
      </div>
      <div className={"flex flex-wrap gap-6 mt-2"}>
        {products.length > 0 && tabType === TabType.PRODUCT && (
          <div>
            <Formik
              initialValues={{ productId: products[0].id }}
              onSubmit={({ productId }: { productId: string }) => {
                router.push(`/admin/events/${productId}/promote`);
              }}
            >
              <Form>
                <div className={"flex flex-col gap-y-4"}>
                  <div>
                    <SelectInput
                      name={"productId"}
                      options={products}
                      optionValueField="id"
                      optionDisplayField="title"
                    />
                  </div>
                  <div>
                    <button className={"btn btn-primary"}>Next</button>
                  </div>
                </div>
              </Form>
            </Formik>
          </div>
        )}

        {tabType === TabType.CUSTOM && (
          <div className="card w-96 bg-base-100 shadow-xl">
            <figure>
              <Image
                height={281}
                width={500}
                src="https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
                alt="Start from Scratch"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Start from Scratch</h2>
              <p>Start from a blank slate.</p>
              <div className="card-actions justify-end">
                <Link
                  className={"btn btn-primary"}
                  href={"/admin/marketing/campaigns/email-builder"}
                >
                  Select
                </Link>
              </div>
            </div>
          </div>
        )}

        {(tabType === TabType.PREDEFINED || tabType === TabType.CUSTOM) &&
          templates.length !== 0 &&
          templates.map((t) => (
            <div key={t.id}>
              <div className="card w-96 bg-base-100 shadow-xl">
                <figure>
                  <Image
                    width={800}
                    height={467}
                    src="https://images.unsplash.com/photo-1600132806370-bf17e65e942f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                    alt="Start from Scratch"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{t.name}</h2>
                  <p>Start from a template.</p>
                  <div className="card-actions justify-end">
                    <Link
                      className="btn btn-primary"
                      href={`/admin/marketing/campaigns/email-builder?templateId=${t.id}`}
                    >
                      Select
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

        {tabType === TabType.PREDEFINED && templates.length === 0 && (
          <div>No pre-defined templates exist</div>
        )}
      </div>
    </>
  );
}
