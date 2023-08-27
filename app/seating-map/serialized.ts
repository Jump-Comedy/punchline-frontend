import {TwoD} from "./seating-block";
import { DisplayObject} from "pixi.js";

export type Serialized = TwoD & {
    id: string
    type: string
    scale?: TwoD
    children?: Serialized[]
}

export type Serializable = DisplayObject & {
    toJson: () => Serialized
    children?: Serializable[]
}