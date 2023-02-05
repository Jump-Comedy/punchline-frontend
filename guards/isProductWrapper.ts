import {ProductWrapper} from "../transformers/getProduct";

export function isProductWrapper(obj: any): obj is ProductWrapper {
    const wrapper = obj as ProductWrapper
    return wrapper.original !== undefined && wrapper.variants !== undefined
}