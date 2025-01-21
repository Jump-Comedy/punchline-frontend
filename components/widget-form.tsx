import React, { useEffect, useState } from "react";
import { DynamicWebComponent } from "@components/dynamic-web-component";
import useBrands from "@hooks/brands";
import { useFormikContext } from "formik";
import { RadioInput } from "@components/forms/radio-input";
import useAccountVenues from "@hooks/account-venues";
import useProductCategories from "@hooks/product-categories";
import { SelectInput } from "@components/forms/select-input";
import { Widget } from "@models/models";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import MiniColorPicker from "@components/mini-color-picker";
import GridHeader from "@components/grid-header";

type ColorOption = {
  property: string;
  label: string;
  value: string;
};

type Options = {
  type: string;
  widget_id: number;
  brand: any;
  category: any;
  venue: any;
  config: any;
  draft_config: any;
};

export default function WidgetForm({
  widget,
  onDraftConfigUpdate,
}: {
  widget: Widget;
  onDraftConfigUpdate: (draft_config: any) => Promise<void>;
}) {
  const formik = useFormikContext<Options>();
  const account = useSelector(selectAccount);
  const { brands } = useBrands();
  const { venues } = useAccountVenues();
  const { productCategories: categories } = useProductCategories();
  const [render, setRender] = useState(0);
  const [domains, setDomains] = useState<string[]>();

  useEffect(() => {
    onDraftConfigUpdate(formik.values.draft_config).then(() =>
      setRender((r) => r + 1),
    );
  }, [formik.values]);

  useEffect(() => {
    if (!brands || !account) return;
    const domains = [account.platform.base_url.replace("https://", "")].concat(
      brands.filter((b) => !!b.domain).map((b) => b.domain),
    );
    formik.setFieldValue("draft_config.domain", domains[0]);
    setDomains(domains);
  }, [brands, account]);

  if (!brands || !venues || !categories || !domains) return <></>;

  return (
    <div className={"flex flex-col gap-8"}>
      <GridHeader title={"Source"} />
      <div className={"flex-none flex flex-col gap-4"}>
        {formik.values.draft_config.sources.map((s: any, idx: number) => (
          <div key={idx}>
            <div className={"flex gap-4"}>
              {brands.length !== 0 && (
                <RadioInput
                  defaultChecked={s.type === "brand"}
                  name={`draft_config.sources[${idx}].type`}
                  value={"brand"}
                  label={"Brand"}
                />
              )}
              {categories.length !== 0 && (
                <RadioInput
                  defaultChecked={s.type === "category"}
                  name={`draft_config.sources[${idx}].type`}
                  value={"category"}
                  label={"Category"}
                />
              )}
              {venues.length !== 0 && (
                <RadioInput
                  defaultChecked={s.type === "venue"}
                  name={`draft_config.sources[${idx}].type`}
                  value={"venue"}
                  label={"Venue"}
                />
              )}
              <div>
                {formik.values.draft_config.sources[idx].type ===
                  "category" && (
                  <SelectInput
                    defaultDisplay={"Select One"}
                    defaultDisplayValue={""}
                    name={`draft_config.sources[${idx}].id`}
                    options={categories}
                    optionDisplayField={"name"}
                    optionValueField={"id"}
                  />
                )}
                {formik.values.draft_config.sources[idx].type === "venue" && (
                  <SelectInput
                    defaultDisplay={"Select One"}
                    defaultDisplayValue={""}
                    name={`draft_config.sources[${idx}].id`}
                    options={venues}
                    optionDisplayField={"name"}
                    optionValueField={"id"}
                  />
                )}
                {formik.values.draft_config.sources[idx].type === "brand" && (
                  <SelectInput
                    defaultDisplay={"Select One"}
                    defaultDisplayValue={""}
                    name={`draft_config.sources[${idx}].id`}
                    options={brands}
                    optionDisplayField={"name"}
                    optionValueField={"id"}
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <GridHeader title={"Other Options"} />

      <div className={"flex flex-col gap-2"}>
        <div>
          <div className={"flex gap-2"}>
            <RadioInput
              defaultChecked={
                !formik.values.draft_config.list_type ||
                formik.values.draft_config.list_type === "big-event-list"
              }
              value={"big-event-list"}
              name={"draft_config.list_type"}
              label={"Big Event List"}
            />
            <RadioInput
              defaultChecked={
                formik.values.draft_config.list_type === "compact-event-list"
              }
              value={"compact-event-list"}
              name={"draft_config.list_type"}
              label={"Compact Event List"}
            />
            <RadioInput
              defaultChecked={
                formik.values.draft_config.list_type === "calendar-event-list"
              }
              value={"calendar-event-list"}
              name={"draft_config.list_type"}
              label={"Calendar Event List"}
            />
          </div>
        </div>
        <div>
          <CheckboxInput
            defaultChecked={formik.values.draft_config.unpack_showtimes}
            value={true}
            isToggle={true}
            name={"draft_config.unpack_showtimes"}
            label={"Show each showtime as its own event"}
          />
        </div>
        {formik.values.draft_config.unpack_showtimes && (
          <div>
            <CheckboxInput
              defaultChecked={
                formik.values.draft_config.show_single_showtime_on_event_page
              }
              value={true}
              isToggle={true}
              name={"draft_config.show_single_showtime_on_event_page"}
              label={"Only show single showtime on event page"}
            />
          </div>
        )}
        {domains.length > 1 && (
          <div>
            <SelectInput
              label={"Domain"}
              name={`draft_config.domain`}
              options={domains}
            />
          </div>
        )}
      </div>
      <GridHeader title={"Colors"} />

      <div>
        <div className={"grid grid-cols-2 md:grid-cols-4 gap-4"}>
          {formik.values.draft_config.colors.map((c: ColorOption) => (
            <div key={c.property}>
              <MiniColorPicker
                label={c.label}
                value={c.value}
                onChange={(color) => {
                  const new_colors = structuredClone(
                    formik.values.draft_config.colors,
                  );
                  const found = new_colors.find(
                    (item: ColorOption) => item.property === c.property,
                  );
                  if (found) {
                    found.value = color;
                  }
                  formik.setFieldValue("draft_config.colors", new_colors);
                }}
              />
            </div>
          ))}
        </div>
      </div>
      <GridHeader title={"Preview"} />

      <div className={"flex-1"}>
        {formik.values.draft_config.sources?.length && (
          <>
            <DynamicWebComponent
              tag="event-list"
              widget-id={formik.values.widget_id}
              draft-mode={true}
              re-render={render}
            />
          </>
        )}
      </div>
    </div>
  );
}
