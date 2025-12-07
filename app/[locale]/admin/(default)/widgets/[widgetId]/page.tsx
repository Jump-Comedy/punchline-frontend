"use client";
import React, { useEffect, useState, use } from "react";
import { Form, Formik } from "formik";
import { PageNameNew } from "@components/page-name-new";
import {
  useGetWidgetQuery,
  usePublishWidgetMutation,
  useResetWidgetMutation,
  useUpdateWidgetMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import WidgetForm from "@components/widget-form";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import CopyWidgetCode from "@components/copy-widget-code";

export default function Page(props0: any) {
  const params = use(props0.params);
  const { data: widget, refetch } = useGetWidgetQuery(params.widgetId);
  const [publish] = usePublishWidgetMutation();
  const [reset] = useResetWidgetMutation();
  const [update] = useUpdateWidgetMutation();
  const [dirty, setDirty] = useState(false);
  const [copyCodeForWidgetId, setCopyCodeForWidgetId] = useState<number>();

  useEffect(() => {
    if (!widget) return;
    setDirty(
      JSON.stringify(widget.config) !== JSON.stringify(widget.draft_config),
    );
  }, [widget]);
  const updateHandler = useErrorHandler(async (draft_config) => {
    await update({ widget_id: params.widgetId, draft_config }).unwrap();
    refetch();
  });
  const publishWidgetHandler = useErrorHandler(
    async () => {
      await publish(params.widgetId).unwrap();
      refetch();
    },
    {
      successMessage: "Widget published",
    },
  );
  const resetWidgetHandler = useErrorHandler(
    async () => {
      await reset(params.widgetId).unwrap();
      refetch();
    },
    {
      successMessage: "Changes discarded",
    },
  );
  if (!widget) return <></>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/widgets"} text={"Manage Widgets"} />
        <BreadcrumbsLastItem text={`Edit Widget ${widget.name}`} />
      </BreadcrumbsWrapper>
      <Formik
        onSubmit={() => undefined}
        initialValues={{
          name: widget.name,
          config: widget.config,
          draft_config: widget.draft_config,
          widget_id: widget.id,
        }}
      >
        {(props) => (
          <Form>
            <div className={"flex flex-col gap-2"}>
              <PageNameNew title={`Edit ${widget.name}`}>
                <div className={"flex items-end gap-x-2"}>
                  <button
                    type={"button"}
                    className={"btn btn-sm md:btn-md"}
                    onClick={() => setCopyCodeForWidgetId(widget.id)}
                  >
                    Copy Widget Code
                  </button>
                  <button
                    type={"button"}
                    disabled={!dirty}
                    className={`btn btn-sm md:btn-md btn-warning ${dirty ? "" : "disabled"}`}
                    onClick={() => resetWidgetHandler()}
                  >
                    Discard Changes
                  </button>
                  <button
                    type={"button"}
                    disabled={!dirty}
                    className={`btn btn-sm md:btn-md btn-primary ${dirty ? "" : "disabled"}`}
                    onClick={() => publishWidgetHandler()}
                  >
                    Save Widget
                  </button>
                </div>
              </PageNameNew>
              <div>
                <WidgetForm
                  widget={widget}
                  onDraftConfigUpdate={async (draft_config) =>
                    await updateHandler(draft_config)
                  }
                />
              </div>
            </div>
          </Form>
        )}
      </Formik>
      {copyCodeForWidgetId && (
        <CopyWidgetCode
          widget_id={copyCodeForWidgetId}
          onCancel={() => setCopyCodeForWidgetId(undefined)}
          onCopy={() => setCopyCodeForWidgetId(undefined)}
        />
      )}
    </>
  );
}
