import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import {
  BRAND_THEME_SETTING_KEYS,
  getBrandThemeSettingValue,
} from "@store/site-slice";
import ColorPicker from "@components/forms/color-picker";
import React from "react";
import EditableToggleField from "@components/forms/editable-toggle-field";
import { useUpdateBrandThemeSettingMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
type BrandBooleanSettingFieldProps = {
  name: string;
  settingKey: BRAND_THEME_SETTING_KEYS;
  onSave: () => void;
  themeSettings: Record<string, any>;
  brand_id: number;
};
export default function BrandBooleanSettingField({
  themeSettings,
  name,
  settingKey,
  onSave,
  brand_id,
}: BrandBooleanSettingFieldProps) {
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
        <EditableToggleField
          defaultChecked={getBrandThemeSettingValue(themeSettings, settingKey)}
          onValue={true}
          offValue={false}
          onSave={async (value) =>
            handleUpdateBrandThemeSetting({ name: settingKey, value, brand_id })
          }
        />
      </GridItem>
    </>
  );
}
