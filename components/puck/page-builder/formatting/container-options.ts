export type ContainerOptions = {
  margin_top: string;
  margin_right: string;
  margin_bottom: string;
  margin_left: string;
  padding_top: string;
  padding_right: string;
  padding_bottom: string;
  padding_left: string;
  background_color: string;
  border_width_top: string;
  border_width_right: string;
  border_width_bottom: string;
  border_width_left: string;
  border_color: string;
  border_radius: string;
};

export const containerDefaults = {
  padding_top: "0",
  padding_right: "0",
  padding_bottom: "0",
  padding_left: "0",
  border_width_top: "0",
  border_width_right: "0",
  border_width_bottom: "0",
  border_width_left: "0",
  margin_top: "0",
  margin_right: "0",
  margin_bottom: "0",
  margin_left: "0",
  background_color: "#ffffff",
  border_color: "#ffffff",
  border_radius: "5",
};

export function spacingStyleProps(props: ContainerOptions) {
  if (!props) return {};
  return {
    paddingTop: `${props.padding_top}px`,
    paddingRight: `${props.padding_right}px`,
    paddingBottom: `${props.padding_bottom}px`,
    paddingLeft: `${props.padding_left}px`,
    marginTop: `${props.margin_top}px`,
    marginRight: `${props.margin_right}px`,
    marginBottom: `${props.margin_bottom}px`,
    marginLeft: `${props.margin_left}px`,
    borderTopWidth: `${props.border_width_top}px`,
    borderRightWidth: `${props.border_width_right}px`,
    borderBottomWidth: `${props.border_width_bottom}px`,
    borderLeftWidth: `${props.border_width_left}px`,
    backgroundColor: `${props.background_color}`,
    borderColor: `${props.border_color}`,
    borderRadius: `${props.border_radius}px`,
    borderStyle: "solid",
  };
}
