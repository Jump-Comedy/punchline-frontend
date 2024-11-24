import { Form, Formik } from "formik";
import { FileInput } from "./forms/file-input";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import QrCode from "./qr-code";
import { FaLink } from "react-icons/fa";
import usePlatformUrl from "@hooks/platform-url";

export type ParticipantValues = {
  id?: string;
  picture: string;
  name: string;
  profile: string;
  instagramProfile: string;
  twitterProfile: string;
  tiktokProfile: string;
  slug: string;
  email?: string;
  websiteUrl?: string;
};
type ParticipantFormFieldsProps = {
  onSubmit: (a: ParticipantValues) => void;
  initialValues: ParticipantValues;
  submitButtonText: string;
};

export function ParticipantFormFields({
  onSubmit,
  initialValues,
  submitButtonText,
}: ParticipantFormFieldsProps) {
  const pictureRef = useRef<any>(null);
  const { makeUrl } = usePlatformUrl();

  if (!makeUrl) return <></>;
  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {(props) => (
        <Form>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl">
            <div className={"grid grid-cols-1 gap-y-6"}>
              <TextInput label="Name" name="name" type="text" />
              {!props.values.id && (
                <TextInput label="Email" name="email" type="text" />
              )}
              <div className={"flex flex-col"}>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  Your comic page
                </label>
                <div className={"join py-2 flex items-center"}>
                  <div className={"join-item bg-gray-100 p-2"}>
                    https://www.jumpcomedy.com/
                  </div>
                  <TextInput
                    additionalClassNames={"join-item"}
                    name="slug"
                    type="text"
                  />
                  <Link
                    target={"_blank"}
                    className={"p-2 underline"}
                    href={`${makeUrl(props.values.slug)}`}
                  >
                    <FaLink />
                  </Link>
                </div>
              </div>
              <TextInput
                textarea
                label="Profile"
                name="profile"
                type="text"
                className="textarea textarea-bordered h-36"
              />
              <TextInput label="Website URL" name="websiteUrl" type="text" />
              <TextInput
                label="Instagram Username (without @)"
                name="instagramProfile"
                type="text"
              />
              <TextInput
                label="Twitter Username (without @)"
                name="twitterProfile"
                type="text"
              />
              <TextInput
                label="TikTok Username (without @)"
                name="tiktokProfile"
                type="text"
              />
              <button className="btn btn-primary" type="submit">
                {submitButtonText}
              </button>
            </div>
            <div>
              <div className="flex items-center gap-x-6">
                {props.values.picture && (
                  <Image
                    className={"flex-none"}
                    ref={pictureRef}
                    src={props.values.picture}
                    alt={props.values.name}
                    width={100}
                    height={100}
                  />
                )}
                <FileInput
                  name="picture"
                  label={"Choose your picture"}
                  className="file-input file-input-bordered w-full max-w-xs"
                />
              </div>
              <QrCode
                fileNameWithoutExtension={`${props.values.slug}-qrcode`}
                data={makeUrl(`/${props.values.slug}`)}
              />
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
