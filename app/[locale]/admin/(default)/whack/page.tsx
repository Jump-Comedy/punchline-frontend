"use client";
import { useGetAdminUsersQuery, useSpoofUserMutation } from "@store/apiSlice";
import { User } from "@medusajs/medusa";
import * as React from "react";
import { useErrorHandler } from "@hooks/error-handler";
import { useAppDispatch } from "@store/store";
import { initializeAccounts } from "@store/account-slice";

export default function Page() {
  const { data: users = [], isLoading } = useGetAdminUsersQuery();
  const dispatch = useAppDispatch();

  const [spoofUser] = useSpoofUserMutation();

  const spoofUserHandler = useErrorHandler(
    async (userId: string) => {
      const result = await spoofUser(userId).unwrap();
      const token = localStorage.getItem("api_token");
      if (token) {
        localStorage.setItem("previous_api_token", token);
      }
      localStorage.setItem("api_token", result.api_token);
      localStorage.removeItem("accountId");
      dispatch(initializeAccounts());
    },
    {
      successMessage: "User spoofed",
    },
  );

  const deleteSpoofedUserHandler = useErrorHandler(
    async () => {
      localStorage.removeItem("accountId");
      const previous = localStorage.getItem("previous_api_token");

      if (previous) {
        localStorage.setItem("api_token", previous);
        dispatch(initializeAccounts());
      }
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
