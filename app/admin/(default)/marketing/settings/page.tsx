"use client";
import { PageName } from "../../../../../components/page-name";
import { MarketingTabs } from "../../../../../components/mailing-list-tabs";
import * as React from "react";
import { useEffect, useState } from "react";
import { TextInput } from "../../../../../components/forms/text-input";
import { Form, Formik } from "formik";
import { useUpdateBrandSettingsMutation } from "../../../../../store/apiSlice";
import { uploadImage } from "../../../../../utils/validate-image";
import { useMedusa } from "../../../../../hooks/medusa";
import { useSelector } from "react-redux";
import { selectAccount, setAccount } from "../../../../../store/account-slice";
import { useAppDispatch } from "../../../../../store/store";
import ColorPicker from "../../../../../components/forms/color-picker";
import { useToastErrorHandler } from "../../../../../hooks/toast-error-handler";
import SingleImageUploadAndDisplay from "../../../../../components/linktree/single-image-upload-and-display";

export type BrandSettings = {
  id: string;
  logoImage: string;
  replyToEmail: string;
  fromEmailName: string;
  brandColor1: string;
  brandColor2: string;
};

export default function Page() {
  const account = useSelector(selectAccount);
  const [initialValues, setInitialValues] = useState<BrandSettings>();
  const [updateAccountSettings] = useUpdateBrandSettingsMutation();
  const { medusa } = useMedusa();
  const dispatch = useAppDispatch();

  const submit = useToastErrorHandler(async (values: BrandSettings) => {
    const result = await uploadImage(medusa, { thumbnail: values.logoImage });
    if (result) {
      values.logoImage = result;
    }
    const acc = await updateAccountSettings({ ...account, ...values }).unwrap();
    dispatch(setAccount(acc));
  }, "Settings updated");
  useEffect(() => {
    if (!account) return;
    setInitialValues({
      id: account.id,
      logoImage: account.logoImage,
      fromEmailName: account.fromEmailName,
      replyToEmail: account.replyToEmail,
      brandColor1: account.brandColor1,
      brandColor2: account.brandColor2,
    });
  }, [account]);

  if (!initialValues) return <div>Loading...</div>;
  return (
    <div>
      <MarketingTabs activeId={"settings"} />
      <PageName title={"Brand Settings"} />
      <Formik initialValues={initialValues} onSubmit={submit}>
        {(props) => (
          <Form>
            <div className={"flex flex-col gap-y-6 max-w-md"}>
              <SingleImageUploadAndDisplay
                name={"logoImage"}
                formProps={props}
              />
              <TextInput
                label={
                  "Default email that customer can reply to (you can change this for each email)"
                }
                name={"replyToEmail"}
              />
              <TextInput
                label={
                  "Default sender name that shows up in Customer Inbox (you can change this for each email)"
                }
                name={"fromEmailName"}
              />
              <ColorPicker
                value={props.values.brandColor1}
                label={"Brand Color 1"}
                onChange={(value: string) =>
                  props.setFieldValue("brandColor1", value)
                }
              />
              <ColorPicker
                value={props.values.brandColor2}
                label={"Brand Color 2"}
                onChange={(value: string) =>
                  props.setFieldValue("brandColor2", value)
                }
              />
              <div>
                <button className={"btn btn-primary"}>Save Settings</button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
