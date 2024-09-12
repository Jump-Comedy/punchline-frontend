"use client";
import * as React from "react";
import { useGetVenueQuery } from "@store/apiSlice";
import Head from "next/head";
import Link from "next/link";
import { useUpdateVenueSettingMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import { TextInput } from "@components/forms/text-input";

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
      <GridItem label={"Venue Logo"} bottom_border={false}>
        <EditableField
          initialValues={{
            value: venue.thumbnail,
            name: "thumbnail",
          }}
          display={
            <>
              {venue.thumbnail ? (
                <div className="w-32 h-auto">
                  <Image
                    alt={"Logo"}
                    src={venue.thumbnail}
                    width={0}
                    height={0}
                    sizes="150vw"
                    style={{ width: "100%", height: "auto" }} // optional
                  />
                </div>
              ) : (
                "Add Logo"
              )}
            </>
          }
          onSave={handleUpdateSetting}
        >
          {(props: any) => (
            <SingleImageUploadAndDisplay formProps={props} name={"value"} />
          )}
        </EditableField>
      </GridItem>
    </>
  );
}
