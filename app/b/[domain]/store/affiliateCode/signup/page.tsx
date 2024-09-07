"use client";
import { useGetAffiliateCodeByCodeQuery } from "@store/adsSlice";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import * as React from "react";

export default function Page({ params }: any) {
  const { data: affiliate_code } = useGetAffiliateCodeByCodeQuery(
    params.affiliateCode,
  );

  if (!affiliate_code) return <div>Loading...</div>;
  return (
    <>
      <Formik
        onSubmit={(values: any) => undefined}
        initialValues={{
          affiliate_code_id: affiliate_code.id,
          first_name: "",
          last_name: "",
          brand_name: "",
        }}
      >
        <Form>
          <TextInput name={"first_name"} label={"First Name"} />
          <TextInput name={"last_name"} label={"Last Name"} />
          <TextInput name={"brand_name"} label={"Company/Brand Name"} />
          <button type={"submit"}>Next</button>
        </Form>
      </Formik>
    </>
  );
}
