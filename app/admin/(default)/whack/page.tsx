"use client";
import {
  useDeleteSpoofedUserMutation,
  useGetAdminUsersQuery,
  useResetConnectedAccountMutation,
  useSpoofUserMutation,
} from "@store/apiSlice";
import { User } from "@medusajs/medusa";
import { useRouter } from "next/navigation";
import { addError, addSuccess } from "../../../../store/messages-slice";
import { useAppDispatch } from "@store/store";
import Head from "next/head";
import * as React from "react";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "@utils/toast-options";
import {
  useCreateSpoofUserMutation,
  useDeleteSpoofUserMutation,
} from "@store/adsSlice";

export default function Page() {
  const router = useRouter();
  const { data: users = [], isLoading } = useGetAdminUsersQuery();

  const [spoofUser] = useSpoofUserMutation();
  const [deleteSpoofedUser] = useDeleteSpoofedUserMutation();
  const [spoofAmplifyUser] = useCreateSpoofUserMutation();
  const [deleteAmplifyUser] = useDeleteSpoofUserMutation();
  const dispatch = useAppDispatch();

  const [resetConnectedAccount] = useResetConnectedAccountMutation();

  const resetConnectedAccountHandler = async (id: string) => {
    try {
      await resetConnectedAccount({ userId: id }).unwrap();
      dispatch(addSuccess("Account reset"));
    } catch (e: any) {
      dispatch(addError(e.data.error));
    }
  };

  const spoofUserHandler = async (userId: string) => {
    try {
      await spoofUser(userId).unwrap();
      await spoofAmplifyUser(userId).unwrap();
      localStorage.removeItem("accountId");
      toast.success(`User spoofed`, toastOptions);
    } catch (e) {
      console.log(e);
      toast.warning(`Could not spoof user`, toastOptions);
    }
  };

  const deleteSpoofedUserHandler = async () => {
    try {
      await deleteSpoofedUser("none").unwrap();
      await deleteAmplifyUser().unwrap();
      localStorage.removeItem("accountId");
      toast.success(`Spoofed user removed`, toastOptions);
    } catch (e) {
      console.log(e);
      toast.warning(`Could not removed spoofed user`, toastOptions);
    }
  };

  return (
    <>
      <Head>
        <title>Manage Users</title>
      </Head>
      <ToastContainer />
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
