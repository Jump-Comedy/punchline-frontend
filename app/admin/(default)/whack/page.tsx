"use client";
import {
  useDeleteSpoofedUserMutation,
  useGetAdminUsersQuery,
  useSpoofUserMutation,
} from "@store/apiSlice";
import { User } from "@medusajs/medusa";
import * as React from "react";
import {
  useCreateSpoofUserMutation,
  useDeleteSpoofUserMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import toast from "react-hot-toast";

export default function Page() {
  const { data: users = [], isLoading } = useGetAdminUsersQuery();

  const [spoofUser] = useSpoofUserMutation();
  const [deleteSpoofedUser] = useDeleteSpoofedUserMutation();
  const [spoofAmplifyUser] = useCreateSpoofUserMutation();
  const [deleteAmplifyUser] = useDeleteSpoofUserMutation();

  const spoofUserHandler = useErrorHandler(
    async (userId: string) => {
      console.log("Spoofing ", userId);
      await spoofUser(userId).unwrap();
      console.log("Spoofed medusa");
      await spoofAmplifyUser(userId).unwrap();
      console.log("spoofed amplify");
      localStorage.removeItem("accountId");
    },
    {
      successMessage: "User spoofed",
      onErrorHandler: (error) => {
        console.log("Error is ", error);
        toast.error(error.message);
      },
    },
  );

  const deleteSpoofedUserHandler = useErrorHandler(
    async () => {
      await deleteSpoofedUser("none").unwrap();
      await deleteAmplifyUser().unwrap();
      localStorage.removeItem("accountId");
    },
    { successMessage: "Spoofed user removed." },
  );

  return (
    <>
      <div>
        <button
          onClick={(e) => deleteSpoofedUserHandler()}
          className="btn btn-secondary"
        >
          Delete Spoofed User
        </button>
      </div>

      {!isLoading && (
        <table className="table w-full">
          <thead>
            <tr>
              <th>Email</th>
              <th>Spoof</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item: User) => (
              <tr key={item.id}>
                <td>{item.email}</td>
                <td>
                  <button
                    onClick={async (e) => await spoofUserHandler(item.id)}
                    className="btn btn-link"
                  >
                    Spoof
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
