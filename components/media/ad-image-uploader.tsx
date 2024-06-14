import React, { useEffect, useState } from "react";
import {
  useCreateInstagramActorIdsByPageIdMutation,
  useCreateMetaAdCreativeMutation,
  useGetCallToActionTypesQuery,
  useGetMetaPagesQuery,
  useLazyGetInstagramActorIdsByPageIdQuery,
} from "@store/adsSlice";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import { SelectInput } from "@components/forms/select-input";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import { ToastContainer } from "react-toastify";
import { MetaObjectStorySpecPreview } from "@components/ad-campaigns/meta-object-story-spec-preview";

enum AdCreativeType {
  IMAGE = "IMAGE",
  VIDEO = "VIDEO",
}

export default function AdsImageUploader({
  adPlatformAccountId,
  onCreate,
  onClose,
}: {
  adPlatformAccountId: string;
  onCreate: (adCreative: any) => void;
  onClose: () => void;
}) {
  const { data: metaPages } = useGetMetaPagesQuery(adPlatformAccountId);
  const [createMetaAdCreative] = useCreateMetaAdCreativeMutation();
  const { data: callToActionTypes } = useGetCallToActionTypesQuery();
  const [getInstagramActorIdsByPageId] =
    useLazyGetInstagramActorIdsByPageIdQuery();
  const [createInstagramActorIdsByPageId] =
    useCreateInstagramActorIdsByPageIdMutation();
  const [adCreativeType, setAdCreativeType] = useState(AdCreativeType.IMAGE);
  const [preview, setPreview] = useState(false);
  const [metaPageId, setMetaPageId] = useState<string>();
  const [pageHasInstagram, setPageHasInstagram] = useState<boolean>();

  useEffect(() => {
    if (!metaPageId) return;
    getInstagramActorIdsByPageId({
      ad_platform_account_id: adPlatformAccountId,
      meta_page_id: metaPageId,
    }).then((r) => {
      setPageHasInstagram(r.data?.length !== 0);
    });
  }, [metaPageId]);

  const createPageBackedAccountHandler = useErrorHandler(
    async () => {
      if (!metaPageId) return;
      await createInstagramActorIdsByPageId({
        ad_platform_account_id: adPlatformAccountId,
        meta_page_id: metaPageId,
      }).unwrap();
      setPageHasInstagram(true);
    },
    {
      successMessage:
        "Page-backed Instagram account created successfully. You can now run Instagram ads.",
    },
  );

  const createAdCreative = useErrorHandler(
    async (values: {
      link: string;
      message: string;
      ad_creative_type: string;
      meta_ad_image_url: string;
      meta_ad_video_url?: string;
      meta_page_id: string;
      meta_call_to_action_type?: string;
      name: string;
    }) => {
      const payload = {
        ...values,
        ad_platform_account_id: adPlatformAccountId,
      };
      const result = await createMetaAdCreative(payload).unwrap();
      onCreate(result);
      onClose();
    },
    { successMessage: "Ad Creative successfully created." },
  );
  if (!metaPages || !callToActionTypes) return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      <div role="tablist" className="tabs tabs-boxed">
        <a
          role="tab"
          onClick={() => setAdCreativeType(AdCreativeType.IMAGE)}
          className={`tab ${adCreativeType === AdCreativeType.IMAGE ? "tab-active" : ""}`}
        >
          Image Ad
        </a>
        <a
          role="tab"
          onClick={() => setAdCreativeType(AdCreativeType.VIDEO)}
          className={`tab ${adCreativeType === AdCreativeType.VIDEO ? "tab-active" : ""}`}
        >
          Video Ad
        </a>
      </div>

      <Formik
        initialValues={{
          name: "",
          message: "",
          link: "",
          meta_page_id: "",
          meta_ad_image_url: "",
          ad_creative_type: adCreativeType,
        }}
        onSubmit={createAdCreative}
      >
        {(props) => (
          <Form>
            {preview ? (
              <div className={"justify-center items-center"}>
                <div className={"flex justify-center"}>
                  <button
                    onClick={() => setPreview(false)}
                    type={"button"}
                    className={"btn btn-sm m-2"}
                  >
                    Close Preview
                  </button>
                </div>
                <MetaObjectStorySpecPreview
                  params={{
                    ...props.values,
                    ad_platform_account_id: adPlatformAccountId,
                  }}
                />
              </div>
            ) : (
              <div className={"flex flex-col gap-y-2 max-w-lg p-2 rounded-xl"}>
                <div className={"font-bold"}>Add New</div>
                <SelectInput
                  label={"Select Page"}
                  options={metaPages.data}
                  name={"meta_page_id"}
                  onChange={(e: any) => {
                    props.handleChange(e);
                    setMetaPageId(e.target.value);
                  }}
                  defaultDisplayValue={""}
                  defaultDisplay={"Select Page"}
                  optionValueField={"id"}
                  optionDisplayField={"name"}
                />
                {pageHasInstagram === false && (
                  <div className={"text-xs"}>
                    This page does not have an Instagram account linked so
                    Instagram ads will not run. You can either go to the Meta
                    and link an Instagram account. Or you can{" "}
                    <button
                      className={"link font-semibold"}
                      type={"button"}
                      onClick={createPageBackedAccountHandler}
                    >
                      click here
                    </button>{" "}
                    and create a page-backed IG account to run Instagram ads
                    without leaving this page.
                  </div>
                )}

                <TextInput
                  name={"name"}
                  label={"Name"}
                  placeholder={"For your reference"}
                />
                <TextInput
                  placeholder={"Link to promote"}
                  name={"link"}
                  label={"Link"}
                />
                <TextInput
                  name={"message"}
                  description={"Message in the ad"}
                  label={"Message"}
                />
                <SelectInput
                  label={"Select CTA"}
                  defaultDisplayValue={""}
                  defaultDisplay={"Select CTA"}
                  options={callToActionTypes}
                  name={"meta_call_to_action_type"}
                  optionValueField={"id"}
                  optionDisplayField={"title"}
                />

                <div className={"flex gap-x-2 items-center"}>
                  <div className={"label-text"}>Image</div>
                  <SingleImageUploadAndDisplay
                    name={"meta_ad_image_url"}
                    formProps={props}
                    onSuccessfulUpload={async (a) => console.log("a is ", a)}
                  />
                </div>

                {adCreativeType === AdCreativeType.VIDEO && (
                  <div className={"flex gap-x-4 items-center"}>
                    <div className={"label-text"}>Video</div>
                    <SingleImageUploadAndDisplay
                      name={"meta_ad_video_url"}
                      formProps={props}
                    />
                  </div>
                )}

                <div className={"flex justify-end gap-x-2"}>
                  <button
                    className={"btn"}
                    type={"button"}
                    onClick={() => onClose()}
                  >
                    Cancel
                  </button>
                  <button
                    className={"btn"}
                    type={"button"}
                    onClick={() => setPreview(true)}
                  >
                    Show Preview
                  </button>
                  <button className={"btn btn-primary"}>
                    Create Ad Creative
                  </button>
                </div>
              </div>
            )}
          </Form>
        )}
      </Formik>
    </>
  );
}
