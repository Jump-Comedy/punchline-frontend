import { useSelector } from "react-redux";
import { selectPosLocation } from "../store/pos-slice";

export function usePosLocation() {
  return useSelector(selectPosLocation);
}
