"use client";
import React from "react";
import { Puck, Render, usePuck } from "@measured/puck";
import "@measured/puck/puck.css";
import { renderToStaticMarkup } from "react-dom/server";
import { Heading } from "@utils/puck/components/heading";
import { ButtonGroup } from "@utils/puck/components/button-group";
import { Text } from "@utils/puck/components/text";
import { Image } from "@utils/puck/components/image";
import { VerticalSpace } from "@utils/puck/components/vertical-space";
import _ from "lodash";
import { RichText } from "@utils/puck/components/rich-text";
import Link from "next/link";
import { SingleButton } from "@utils/puck/components/single-button";

function escapeHtml(text: string) {
  return _.replace(_.replace(text, /\n/g, ""), /"/g, '\\"');
}
type HtmlBuilderProps = {
  onSave: (data: string, html: string) => void;
  onTemplateSave?: (data: string, html: string) => void;
  onBack?: () => void;
  back_label?: string;
  title?: string;
  event_replacement_vars?: {
    logo: string;
    thumbnail: string;
    title: string;
    description: string;
    venue_name: string;
    venue_address: string;
    permalink: string;
    showtime: string;
  };
  initial_data?: any;
};

function ActionButtons({
  onSave,
  onTemplateSave,
  back_label,
  onBack,
}: {
  back_label?: string;
  onBack?: () => void;
  onSave: (data: any) => void;
  onTemplateSave?: (data: any) => void;
}) {
  const puck = usePuck();

  return (
    <div className={"flex gap-x-2"}>
      <button
        onClick={() => {
          onSave(puck.appState.data);
        }}
        type={"button"}
        className={"btn btn-sm btn-primary"}
      >
        Save & Continue
      </button>
      {back_label && onBack && (
        <button
          type={"button"}
          className={"btn btn-sm"}
          onClick={() => onBack()}
        >
          {back_label}
        </button>
      )}
      {onTemplateSave && (
        <button
          className={"btn btn-sm"}
          onClick={() => onTemplateSave(puck.appState.data)}
        >
          Save as Template
        </button>
      )}
    </div>
  );
}
export default function HtmlBuilder2({
  event_replacement_vars,
  initial_data,
  back_label,
  onBack,
  onSave,
  title,
  onTemplateSave,
}: HtmlBuilderProps) {
  let data;
  // Describe the initial data
  if (initial_data && event_replacement_vars) {
    data = initial_data;
    data = _.replace(initial_data, /CTA_TOKEN/g, "Get Tickets!");
    data = _.replace(data, "THUMBNAIL_TOKEN", event_replacement_vars.thumbnail);
    data = _.replace(data, "SHOWTIME_TOKEN", event_replacement_vars.showtime);
    data = _.replace(
      data,
      "TITLE_TOKEN",
      escapeHtml(event_replacement_vars.title),
    );
    data = _.replace(
      data,
      /PERMALINK_TOKEN/g,
      event_replacement_vars.permalink,
    );
    data = _.replace(
      data,
      "DESCRIPTION_TOKEN",
      escapeHtml(event_replacement_vars.description),
    );
    data = _.replace(
      data,
      "VENUE_NAME_TOKEN",
      escapeHtml(event_replacement_vars.venue_name),
    );
    data = _.replace(
      data,
      "VENUE_ADDRESS_TOKEN",
      escapeHtml(event_replacement_vars.venue_address),
    );
    data = JSON.parse(data);
  } else if (initial_data) {
    data = JSON.parse(initial_data);
  }

  const config = {
    components: {
      Heading,
      Text,
      RichText,
      SingleButton,
      ButtonGroup,
      Image,
      VerticalSpace,
    },
    root: {
      render: ({ children }: any) => {
        return (
          <div
            style={{
              padding: "10px",
              margin: "auto",
              width: "600px",
              maxWidth: "100%",
            }}
          >
            {children}
          </div>
        );
      },
    },
  };

  // Save the data to your database
  const internalSave = (data: any) => {
    const html = renderToStaticMarkup(<Render config={config} data={data} />);
    onSave(
      data,
      `<html><head><style>body {font-family: arial}</style></head><body>${html}</body></html>`,
    );
  };

  // Save the data to your database
  const internalTemplateSave = (data: any) => {
    if (onTemplateSave) {
      const html = renderToStaticMarkup(<Render config={config} data={data} />);
      onTemplateSave(data, `<html><body>${html}</body></html>`);
    }
  };

  return (
    <div className={"mt-20 pt-20"}>
      <Puck
        overrides={{
          headerActions: ({ children }) => (
            <ActionButtons
              onBack={onBack}
              back_label={back_label}
              onSave={internalSave}
              onTemplateSave={onTemplateSave ? internalTemplateSave : undefined}
            />
          ),
        }}
        headerTitle={title}
        config={config}
        data={data}
      />
    </div>
  );
}
