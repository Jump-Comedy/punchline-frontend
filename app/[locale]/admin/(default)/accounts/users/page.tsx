"use client";
import useAccountPrivileges from "@hooks/account-privileges";
import TableActionHeader from "@components/tables/table-action-header";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import { useState } from "react";
import { AccountPrivilege, FormModes } from "@models/models";
import AccountPrivilegeFormFields, {
  AccountPrivilegeValues,
} from "@components/account-privilege-form-fields";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import {
  useAddAccountPrivilegeMutation,
  useDeleteAccountPrivilegeMutation,
  useUpdateAccountPrivilegeMutation,
} from "@store/apiSlice";
import { formatDate } from "@jumpcomedy/utils";
import { useErrorHandler } from "@hooks/error-handler";
import { useAdminUser } from "@hooks/admin-user";
import ConfirmPromptButton from "@components/confirm-prompt-button";

export default function Page() {
  const { accountPrivileges, refetch } = useAccountPrivileges();
  const [showAddModal, setShowAddModal] = useState(false);
  const [accountPrivilege, setAccountPrivilege] = useState<AccountPrivilege>();
  const account = useSelector(selectAccount);
  const { id } = useAdminUser();
  const [addAccountPrivilege] = useAddAccountPrivilegeMutation();
  const [updateAccountPrivilege] = useUpdateAccountPrivilegeMutation();
  const [deleteAccountPrivilege] = useDeleteAccountPrivilegeMutation();

  const addHandler = useErrorHandler(
    async (values: AccountPrivilegeValues) => {
      await addAccountPrivilege(values).unwrap();
      setShowAddModal(false);
      refetch();
    },
    { successMessage: "Access added" },
  );

  const updateHandler = useErrorHandler(
    async (values: AccountPrivilegeValues) => {
      await updateAccountPrivilege(values).unwrap();
      setAccountPrivilege(undefined);
      refetch();
    },
    { successMessage: "Access updated" },
  );

  const deleteHandler = useErrorHandler(
    async (accountPrivilegeId: string) => {
      await deleteAccountPrivilege(accountPrivilegeId).unwrap();
      refetch();
    },
    { successMessage: "Access deleted" },
  );

  if (!accountPrivileges || !account || !id) return <div>Loading...</div>;

  return (
    <div>
      <TableActionHeader
        linkText={"Add User to Account"}
        onClick={() => setShowAddModal(true)}
        title={"Account Users"}
        description={"Users with access to your account"}
      />
      <TableWrapper>
        <thead className="bg-gray-50">
          <tr>
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Role</TableColumn>
            <TableColumn heading={true}>Updated</TableColumn>
            <TableColumn heading={true}>Delete</TableColumn>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {accountPrivileges?.map((ap) => (
            <tr key={ap.id}>
              <TableColumn>
                <button
                  className={"btn-link"}
                  onClick={() => setAccountPrivilege(ap)}
                >
                  {ap.user.email}
                </button>
              </TableColumn>
              <TableColumn>{ap.permission.name}</TableColumn>
              <TableColumn>{formatDate(ap.updated_at)}</TableColumn>
              <TableColumn>
                {ap.user.id !== id && (
                  <ConfirmPromptButton
                    buttonLabel={"Remove"}
                    onConfirm={() => deleteHandler(ap.id)}
                    classNames={"btn btn-error btn-sm"}
                  />
                )}
              </TableColumn>
            </tr>
          ))}
        </tbody>
      </TableWrapper>

      {showAddModal && (
        <AccountPrivilegeFormFields
          onSubmit={addHandler}
          onClose={() => setShowAddModal(false)}
          initialValues={{ accountId: account.id, email: "", permissionId: "" }}
          submitButtonText="Add Access"
          mode={FormModes.CREATE}
        />
      )}

      {accountPrivilege && (
        <AccountPrivilegeFormFields
          onSubmit={updateHandler}
          onClose={() => setAccountPrivilege(undefined)}
          initialValues={{
            email: accountPrivilege.user.email, // display only
            privilegeId: accountPrivilege.id,
            permissionId: accountPrivilege.permission.id,
          }}
          submitButtonText="Update Access"
          mode={FormModes.UPDATE}
        />
      )}
    </div>
  );
}
