"use client";
import { useGetAdminUsersQuery, useSpoofUserMutation } from "@store/apiSlice";
import { User } from "@medusajs/medusa";
import * as React from "react";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page() {
  const { data: users = [], isLoading } = useGetAdminUsersQuery();

  const [spoofUser] = useSpoofUserMutation();

  const spoofUserHandler = useErrorHandler(
    async (userId: string) => {
      const result = await spoofUser(userId).unwrap();
      localStorage.setItem("api_token", result.api_token);
      localStorage.removeItem("accountId");
    },
    {
      successMessage: "User spoofed",
    },
  );

  const deleteSpoofedUserHandler = useErrorHandler(
    async () => {
      localStorage.removeItem("accountId");
      localStorage.removeItem("api_token");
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
