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
import { PageNameNew } from "@components/page-name-new";
type ColorOption = {
  property: string;
  label: string;
  value: string;
};
const color_options: ColorOption[] = [
  {
    property: "main-bg-color",
    label: "Main Background Color",
    value: "#9F0500",
  },
  {
    property: "widget-bg-color",
    label: "Widget Background Color",
    value: "#000000",
  },
  {
    property: "showtime-bg-color",
    label: "Showtime Background Color",
    value: "#1042C3",
  },
  {
    property: "showtime-text-color",
    label: "Showtime Text Color",
    value: "#ffffff",
  },
  {
    property: "event-title-color",
    label: "Event Title Color",
    value: "#ffffff",
  },
  {
    property: "venue-name-text-color",
    label: "Venue Name Text Color",
    value: "#eeeeee",
  },
  {
    property: "venue-address-text-color",
    label: "Venue Address Text Color",
    value: "#eeeeee",
  },
  {
    property: "buy-link-bg-color",
    label: "Buy Link Background Color",
    value: "#000000",
  },
  {
    property: "buy-link-text-color",
    label: "Buy Link Text Color",
    value: "#ffffff",
  },
];

type Options = {
  type: string;
  id: any;
  brand: any;
  category: any;
  venue: any;
  colors: ColorOption[];
};
function Component() {
  const formik = useFormikContext<Options>();
  const { brands } = useBrands();
  const { venues } = useAccountVenues();
  const { productCategories: categories } = useProductCategories();

  const getColorsAsProps = (colors: ColorOption[]) => {
    return colors.reduce(
      (acc, option) => {
        acc[option.property] = option.value;
        return acc;
      },
      {} as Record<string, string>,
    );
  };
  useEffect(() => {
    formik.setFieldValue(
      "id",
      formik.values[formik.values.type as keyof Options],
    );
  }, [formik.values.brand, formik.values.category, formik.values.venue]);

  if (!brands || !venues || !categories || !formik) return <></>;

  return (
    <div className={"flex gap-10"}>
      <div className={"flex-none flex flex-col"}>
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
        <div className={"grid grid-cols-1 md:grid-cols-2 gap-3"}>
          {color_options.map((c) => (
            <div key={c.property}>
              <ColorPicker
                value={c.value}
                label={c.label}
                onChange={(color: string) => {
                  const new_colors = structuredClone(formik.values.colors);
                  const found = new_colors.find(
                    (item) => item.property === c.property,
                  );
                  if (found) {
                    found.value = color;
                  }
                  formik.setFieldValue("colors", new_colors);
                }}
              />
            </div>
          ))}
        </div>
      </div>
      <div className={"flex-1"}>
        {formik.values.colors && formik.values.id && formik.values.type && (
          <>
            <DynamicWebComponent
              tag="event-list"
              type-id={formik.values.id}
              type={formik.values.type}
              {...getColorsAsProps(formik.values.colors)}
            />
          </>
        )}
      </div>
    </div>
  );
}
export default function Page() {
  return (
    <>
      <PageNameNew title={"Widget Builder"} />
      <Formik
        onSubmit={() => undefined}
        initialValues={{
          colors: color_options,
          id: "",
          type: "",
        }}
      >
        <Form>
          <Component />
        </Form>
      </Formik>
    </>
  );
}
