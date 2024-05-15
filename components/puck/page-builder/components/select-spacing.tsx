import React from "react";
import { SpacingProps } from "@components/puck/page-builder/formatting/spacing";
import ColorPicker from "@components/forms/color-picker";

const Input = ({
  value,
  name,
  onChange,
}: {
  value: string;
  name: string;
  onChange: (value: string) => void;
}) => {
  return (
    <input
      type={"text"}
      className={"w-14 border b-1 text-center text-xs"}
      defaultValue={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
export default function SelectSpacing({
  values,
  onChange,
}: {
  values: SpacingProps;
  onChange: any;
}) {
  if (!values) return <div></div>;
  return (
    <div className={"flex flex-col gap-y-6"}>
      <div className={"flex flex-col gap-2 text-center"}>
        <div className={"text-xs text-gray-500"}>Padding</div>
        <div className={"flex justify-center"}>
          <Input
            value={values.padding_top}
            name={"padding_top"}
            onChange={(value) => {
              onChange({ ...values, padding_top: value });
            }}
          />
        </div>
        <div className={"flex flex-row justify-center items-center gap-2"}>
          <Input
            value={values.padding_left}
            name={"padding_left"}
            onChange={(value) => {
              onChange({ ...values, padding_left: value });
            }}
          />

          <Input
            value={values.padding_right}
            name={"padding_right"}
            onChange={(value) => {
              onChange({ ...values, padding_right: value });
            }}
          />
        </div>
        <div className={"flex justify-center"}>
          <Input
            value={values.padding_bottom}
            name={"padding_bottom"}
            onChange={(value) => {
              onChange({ ...values, padding_bottom: value });
            }}
          />
        </div>
      </div>
      <div className={"flex flex-col gap-2 text-center"}>
        <div className={"text-xs text-gray-500"}>Margin</div>
        <div className={"flex justify-center"}>
          <Input
            value={values.margin_top}
            name={"margin_top"}
            onChange={(value) => {
              onChange({ ...values, margin_top: value });
            }}
          />
        </div>
        <div className={"flex flex-row justify-center items-center gap-2"}>
          <Input
            value={values.margin_left}
            name={"margin_left"}
            onChange={(value) => {
              onChange({ ...values, margin_left: value });
            }}
          />

          <Input
            value={values.margin_right}
            name={"margin_right"}
            onChange={(value) => {
              onChange({ ...values, margin_right: value });
            }}
          />
        </div>
        <div className={"flex justify-center"}>
          <Input
            value={values.margin_bottom}
            name={"margin_bottom"}
            onChange={(value) => {
              onChange({ ...values, margin_bottom: value });
            }}
          />
        </div>
      </div>
      <div className={"flex flex-col gap-2 text-center"}>
        <div className={"text-xs text-gray-500"}>Border Width</div>
        <div className={"flex justify-center"}>
          <Input
            value={values.border_width_top}
            name={"border_width_top"}
            onChange={(value) => {
              onChange({ ...values, border_width_top: value });
            }}
          />
        </div>
        <div className={"flex flex-row justify-center items-center gap-2"}>
          <Input
            value={values.border_width_right}
            name={"border_width_right"}
            onChange={(value) => {
              onChange({ ...values, border_width_right: value });
            }}
          />

          <Input
            value={values.border_width_bottom}
            name={"border_width_bottom"}
            onChange={(value) => {
              onChange({ ...values, border_width_bottom: value });
            }}
          />
        </div>
        <div className={"flex justify-center"}>
          <Input
            value={values.border_width_left}
            name={"border_width_left"}
            onChange={(value) => {
              onChange({ ...values, border_width_left: value });
            }}
          />
        </div>
      </div>
      <div className={"flex flex-col gap-2 text-center items-center"}>
        <div className={"text-xs text-gray-500"}>Border Color</div>

        <ColorPicker
          onChange={(value) => onChange({ ...values, border_color: value })}
          value={values.border_color}
        />
      </div>
      <div className={"flex flex-col gap-2 text-center items-center"}>
        <div className={"text-xs text-gray-500"}>Border Radius</div>
        <Input
          value={values.border_radius}
          name={"border_radius"}
          onChange={(value) => {
            onChange({ ...values, border_radius: value });
          }}
        />
      </div>
      <div className={"flex flex-col gap-2 text-center items-center"}>
        <div className={"text-xs text-gray-500"}>Background Color</div>

        <ColorPicker
          onChange={(value) => onChange({ ...values, background_color: value })}
          value={values.background_color}
        />
      </div>
    </div>
  );
}
