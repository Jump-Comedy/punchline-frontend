"use client";
import ColorPicker from "@components/forms/color-picker";
import React, { useEffect, useState } from "react";
import { DynamicWebComponent } from "@components/dynamic-web-component";
import useBrands from "@hooks/brands";
import { Form, Formik, useFormikContext } from "formik";
import { RadioInput } from "@components/forms/radio-input";
import useAccountVenues from "@hooks/account-venues";
import useProductCategories from "@hooks/product-categories";
import { SelectInput } from "@components/forms/select-input";

type Options = {
  type: string;
  id: any;
  brand: any;
  category: any;
  venue: any;
};
function Component() {
  const formik = useFormikContext<Options>();
  const { brands } = useBrands();
  const { venues } = useAccountVenues();
  const { productCategories: categories } = useProductCategories();
  const [mainBgColor, setMainBgColor] = useState("#C31042");
  const [id, setId] = useState();
  useEffect(() => {
    if (formik.values.type === "brand") {
      setId(formik.values.brand);
    } else if (formik.values.type === "category") {
      setId(formik.values.category);
    } else if (formik.values.type === "venue") {
      setId(formik.values.venue);
    }
  }, [formik]);

  if (!brands || !venues || !categories || !formik) return <></>;

  return (
    <div className={"flex gap-10"}>
      <div className={"flex flex-col"}>
        <div>
          <ColorPicker
            label={"Main Background Color"}
            onChange={(color: string) => setMainBgColor(color)}
          />
        </div>

        <div className={"flex gap-x-2"}>
          {brands.length !== 0 && (
            <RadioInput name={"type"} value={"brand"} label={"Brand"} />
          )}
          {categories.length !== 0 && (
            <RadioInput name={"type"} value={"category"} label={"Category"} />
          )}
          {venues.length !== 0 && (
            <RadioInput name={"type"} value={"venue"} label={"Venue"} />
          )}
        </div>
        <div>
          {formik.values.type === "category" && (
            <SelectInput
              defaultDisplay={"Select One"}
              defaultDisplayValue={""}
              label={"Category"}
              name={"category"}
              options={categories}
              optionDisplayField={"name"}
              optionValueField={"id"}
            />
          )}
          {formik.values.type === "venue" && (
            <SelectInput
              defaultDisplay={"Select One"}
              defaultDisplayValue={""}
              label={"Venue"}
              name={"venue"}
              options={venues}
              optionDisplayField={"name"}
              optionValueField={"id"}
            />
          )}
          {formik.values.type === "brand" && (
            <SelectInput
              defaultDisplay={"Select One"}
              defaultDisplayValue={""}
              label={"Brand"}
              name={"brand"}
              options={brands}
              optionDisplayField={"name"}
              optionValueField={"id"}
            />
          )}
        </div>
      </div>
      <div>
        <>
          {id && formik.values.type && (
            <DynamicWebComponent
              tag="event-list"
              type-id={id}
              type={formik.values.type}
              main-bg-color={mainBgColor}
            />
          )}
        </>
      </div>
    </div>
  );
}
export default function Page() {
  return (
    <Formik onSubmit={() => undefined} initialValues={{}}>
      <Form>
        <Component />
      </Form>
    </Formik>
  );
}
