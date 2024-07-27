import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import {
  BRAND_THEME_SETTING_KEYS,
  getBrandThemeSettingValue,
} from "@store/site-slice";
import ColorPicker from "@components/forms/color-picker";
import React from "react";
type BrandThemeColorSettingFieldProps = {
  name: string;
  settingKey: BRAND_THEME_SETTING_KEYS;
  onSave: (values: {
    name: string;
    value: string;
    brand_id: number;
  }) => Promise<void>;
  themeSettings: Record<string, any>;
};
export default function BrandThemeColorSettingField({
  themeSettings,
  name,
  settingKey,
  onSave,
}: BrandThemeColorSettingFieldProps) {
  return (
    <>
      <GridItem label={name}>
        <EditableField
          initialValues={{
            value: getBrandThemeSettingValue(themeSettings, settingKey),
            name: settingKey,
          }}
          display={
            <div
              className={"border b-gray-100 min-h-4 rounded min-w-16 flex"}
              style={{
                backgroundColor: getBrandThemeSettingValue(
                  themeSettings,
                  settingKey,
                ),
              }}
            ></div>
          }
          onSave={onSave}
        >
          {(props: any) => (
            <ColorPicker
              value={getBrandThemeSettingValue(themeSettings, settingKey)}
              onChange={(color) => {
                props.setFieldValue("value", color);
              }}
            />
          )}
        </EditableField>
      </GridItem>
    </>
  );
}
