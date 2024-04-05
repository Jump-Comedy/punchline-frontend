import { FaStar } from "react-icons/fa";
import * as React from "react";
import { useState } from "react";
import {
  useAddFavoriteMutation,
  useDeleteFavoriteMutation,
} from "../store/apiSlice";
import { useToastErrorHandler } from "../hooks/toast-error-handler";
import { Favorite } from "../models/models";
import { ToastContainer } from "react-toastify";

type FavoriteProps = {
  resourceId: string;
  resourceType: string;
  onSuccess?: () => void;
  active?: Favorite;
};
export default function Favorite({
  resourceId,
  resourceType,
  onSuccess,
  active,
}: FavoriteProps) {
  const [addFavorite] = useAddFavoriteMutation();
  const [deleteFavorite] = useDeleteFavoriteMutation();
  const [internalActive, setInternalActive] = useState(active);

  const toggle = useToastErrorHandler(async () => {
    if (internalActive) {
      await deleteFavorite(internalActive.id).unwrap();
      setInternalActive(undefined);
    } else if (!internalActive) {
      const favorite = await addFavorite({ resourceId, resourceType }).unwrap();
      setInternalActive(favorite);
    }
    if (onSuccess) {
      onSuccess();
    }
  });

  return (
    <>
      <button onClick={toggle}>
        {internalActive ? (
          <FaStar className={"hover:cursor-pointer text-xl text-yellow-400"} />
        ) : (
          <FaStar className={"hover:cursor-pointer text-xl text-gray-300"} />
        )}
      </button>
      <ToastContainer />
    </>
  );
}
