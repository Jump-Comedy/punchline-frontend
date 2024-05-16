export type ImageProps = {
  width: string;
  rounding: string;
};

export const imageDefaults = {
  width: "250",
  rounding: "rounded-none",
};

export const imageOptions = [
  { label: "None", value: "" },
  { label: "Circle", value: "rounded rounded-full" },
  { label: "Squircle", value: "mask mask-squircle" },
  { label: "Hexagon", value: "mask mask-hexagon" },
  { label: "Triangle", value: "mask mask-triangle" },
];

export function imageStyleProps(props: ImageProps) {
  if (!props) return {};
  return {
    width: `${props.width}px`,
  };
}

export function imageClassNames(props: ImageProps) {
  if (!props) return "";
  return props.rounding;
}
