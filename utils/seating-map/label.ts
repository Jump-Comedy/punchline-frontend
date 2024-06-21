import { Text, TextStyle } from "pixi.js";
import _ from "lodash";
import { setDraggable } from "@utils/seating-map/make-draggable";

export class Label extends Text {
  type = "Label";

  constructor(
    text: string,
    style: Partial<TextStyle>,
    options?: { make_draggable: boolean },
  ) {
    super(text, style);
    if (options?.make_draggable) {
      setDraggable(this);
    }
  }

  toJson() {
    return {
      x: this.x,
      y: this.y,
      text: this.text,
      type: "Label",
      style: _.pick(this.style, ["fontFamily", "fontSize", "fill", "align"]),
    };
  }
}
