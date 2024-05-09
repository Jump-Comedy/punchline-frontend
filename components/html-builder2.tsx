"use client";
import React from "react";
import { Puck, Render } from "@measured/puck";
import "@measured/puck/puck.css";
import { renderToStaticMarkup } from "react-dom/server";
import { Heading } from "@utils/puck/components/heading";
import { ButtonGroup } from "@utils/puck/components/button-group";
import { Text } from "@utils/puck/components/text";
import { Image } from "@utils/puck/components/image";
import { VerticalSpace } from "@utils/puck/components/vertical-space";
import _ from "lodash";
import { RichText } from "@utils/puck/components/rich-text";

type HtmlBuilderProps = {
  onSave: (data: string, html: string) => void;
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
export default function HtmlBuilder2({
  event_replacement_vars,
  initial_data,
  onSave,
}: HtmlBuilderProps) {
  let data;
  // Describe the initial data
  if (initial_data && event_replacement_vars) {
    data = initial_data;
    data = _.replace(initial_data, /CTA_TOKEN/g, "Get Tickets!");
    data = _.replace(data, "THUMBNAIL_TOKEN", event_replacement_vars.thumbnail);
    data = _.replace(data, "TITLE_TOKEN", event_replacement_vars.title);
    data = _.replace(
      data,
      /PERMALINK_TOKEN/g,
      event_replacement_vars.permalink,
    );
    data = _.replace(
      data,
      "DESCRIPTION_TOKEN",
      // @ts-ignore
      _.replace(event_replacement_vars.description, /\n/g, ""),
    );
    data = _.replace(
      data,
      "VENUE_NAME_TOKEN",
      event_replacement_vars.venue_name,
    );
    data = _.replace(
      data,
      "VENUE_ADDRESS_TOKEN",
      event_replacement_vars.venue_address,
    );
    console.log("daddd ", data);
    data = JSON.parse(data);
  }

  const config = {
    components: { Heading, ButtonGroup, Text, RichText, Image, VerticalSpace },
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
  const save = (data: any) => {
    const html = renderToStaticMarkup(<Render config={config} data={data} />);
    onSave(data, `<html><body>${html}</body></html>`);
  };

  return (
    <div className={"mt-20 pt-20 bg-red-400"}>
      <Puck
        headerTitle={"Email Builder"}
        config={config}
        data={data}
        onPublish={save}
      />
    </div>
  );
}
