"use client";
import {
  useDeleteSpoofedUserMutation,
  useGetAdminUsersQuery,
  useResetConnectedAccountMutation,
  useSpoofUserMutation,
} from "@store/apiSlice";
import { User } from "@medusajs/medusa";
import { useAppDispatch } from "@store/store";
import Head from "next/head";
import * as React from "react";
import {
  useCreateSpoofUserMutation,
  useDeleteSpoofUserMutation,
} from "@store/adsSlice";
import toast from "react-hot-toast";

export default function Page() {
  const { data: users = [], isLoading } = useGetAdminUsersQuery();

  const [spoofUser] = useSpoofUserMutation();
  const [deleteSpoofedUser] = useDeleteSpoofedUserMutation();
  const [spoofAmplifyUser] = useCreateSpoofUserMutation();
  const [deleteAmplifyUser] = useDeleteSpoofUserMutation();
  const dispatch = useAppDispatch();

  const [resetConnectedAccount] = useResetConnectedAccountMutation();

  const spoofUserHandler = async (userId: string) => {
    try {
      await spoofUser(userId).unwrap();
      await spoofAmplifyUser(userId).unwrap();
      localStorage.removeItem("accountId");
      toast.success(`User spoofed`);
    } catch (e) {
      console.log(e);
      toast.error(`Could not spoof user`);
    }
  };

  const deleteSpoofedUserHandler = async () => {
    try {
      await deleteSpoofedUser("none").unwrap();
      await deleteAmplifyUser().unwrap();
      localStorage.removeItem("accountId");
      toast.success(`Spoofed user removed`);
    } catch (e) {
      console.log(e);
      toast.error(`Could not removed spoofed user`);
    }
  };

  return (
    <>
      <Head>
        <title>Manage Users</title>
      </Head>
      <td>
        <button
          onClick={(e) => deleteSpoofedUserHandler()}
          className="btn btn-secondary"
        >
          Delete Spoofed User
        </button>
      </td>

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
                    onClick={(e) => spoofUserHandler(item.id)}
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
