import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import {
  BRAND_THEME_SETTING_KEYS,
  defaultLocalizedValue,
  getBrandThemeSettingValue,
} from "@store/site-slice";
import React from "react";
import { useUpdateBrandThemeSettingMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { TextInput } from "@components/forms/text-input";

type BrandTextSettingFieldProps = {
  name: string;
  settingKey: BRAND_THEME_SETTING_KEYS;
  onSave: () => void;
  themeSettings: Record<string, any>;
  brand_id: number;
};
export default function BrandTextSettingField({
  themeSettings,
  name,
  settingKey,
  onSave,
  brand_id,
}: BrandTextSettingFieldProps) {
  const [updateBrandThemeSetting] = useUpdateBrandThemeSettingMutation();
  const handleUpdateBrandThemeSetting = useErrorHandler(
    async (values) => {
      await updateBrandThemeSetting({
        value: values.value,
        name: values.name,
        brand_id,
      }).unwrap();
      onSave();
    },
    { successMessage: "Updated setting" },
  );

  return (
    <>
      <GridItem label={name}>
        <EditableField
          initialValues={{
            name: settingKey,
            value: getBrandThemeSettingValue(themeSettings, settingKey)
              .default_value.value,
          }}
          onSave={async (values) =>
            handleUpdateBrandThemeSetting({
              name: settingKey,
              value: defaultLocalizedValue(values.value),
              brand_id,
            })
          }
          display={
            getBrandThemeSettingValue(themeSettings, settingKey).default_value
              .value
          }
        >
          {(props: any) => <TextInput label={name} name="value" type="text" />}
        </EditableField>
      </GridItem>
    </>
  );
}
