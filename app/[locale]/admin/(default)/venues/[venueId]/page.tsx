"use client";
import * as React from "react";
import { useGetVenueQuery } from "@store/apiSlice";
import Head from "next/head";
import Link from "next/link";
import { useUpdateVenueSettingMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import Picture from "@components/fields/picture";

export default function Page({ params }: any) {
  const { data: venue, refetch } = useGetVenueQuery(params.venueId);
  const [updateSetting] = useUpdateVenueSettingMutation();
  const handleUpdateSetting = useErrorHandler(
    async (values: any) => {
      await updateSetting({
        venue_id: params.venueId,
        ...values,
      }).unwrap();
      refetch();
    },
    {
      successMessage: "Updated successfully",
    },
  );

  if (!venue) return <>Loading...</>;
  return (
    <>
      <Head>
        <title>Edit Venue</title>
      </Head>
      <div className="text-sm breadcrumbs">
        <ul>
          <li>
            <Link href={"/admin/venues/list"}>Manage Venues</Link>
          </li>
          <li>Edit {venue.name}</li>
        </ul>
      </div>
      <GridItem label={"Name"}>
        <EditableField
          initialValues={{ value: venue.name, name: "name" }}
          display={venue.name}
          onSave={handleUpdateSetting}
        >
          {(props: any) => <TextInput name={"value"} />}
        </EditableField>
      </GridItem>
      <Picture
        label={"Venue Thumbnail"}
        value={venue.thumbnail}
        onSave={(url) => handleUpdateSetting({ name: "thumbnail", value: url })}
      />
    </>
  );
}
