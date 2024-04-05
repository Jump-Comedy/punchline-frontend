"use client";
import useAccountPrivileges from "../../../../../hooks/account-privileges";
import TableActionHeader from "../../../../../components/tables/table-action-header";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import { useState } from "react";
import { AccountPrivilege, FormModes } from "../../../../../models/models";
import AccountPrivilegeFormFields, {
  AccountPrivilegeValues,
} from "../../../../../components/account-privilege-form-fields";
import { selectAccount } from "../../../../../store/account-slice";
import { useSelector } from "react-redux";
import { useToastErrorHandler } from "../../../../../hooks/toast-error-handler";
import {
  useAddAccountPrivilegeMutation,
  useDeleteAccountPrivilegeMutation,
  useUpdateAccountPrivilegeMutation,
} from "../../../../../store/apiSlice";
import { ToastContainer } from "react-toastify";
import { formatDate } from "../../../../../utils/date";

export default function Page() {
  const { accountPrivileges, refetch } = useAccountPrivileges();
  const [showAddModal, setShowAddModal] = useState(false);
  const [accountPrivilege, setAccountPrivilege] = useState<AccountPrivilege>();
  const account = useSelector(selectAccount);
  const [addAccountPrivilege] = useAddAccountPrivilegeMutation();
  const [updateAccountPrivilege] = useUpdateAccountPrivilegeMutation();
  const [deleteAccountPrivilege] = useDeleteAccountPrivilegeMutation();

  const addHandler = useToastErrorHandler(
    async (values: AccountPrivilegeValues) => {
      await addAccountPrivilege(values).unwrap();
      setShowAddModal(false);
      refetch();
    },
    "Access added",
  );

  const updateHandler = useToastErrorHandler(
    async (values: AccountPrivilegeValues) => {
      await updateAccountPrivilege(values).unwrap();
      setAccountPrivilege(undefined);
      refetch();
    },
    "Access updated",
  );

  const deleteHandler = useToastErrorHandler(
    async (accountPrivilegeId: string) => {
      await deleteAccountPrivilege(accountPrivilegeId).unwrap();
      refetch();
    },
    "Access deleted",
  );

  if (!accountPrivileges || !account) return <div>Loading...</div>;

  return (
    <div>
      <ToastContainer />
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
                <button
                  onClick={() => deleteHandler(ap.id)}
                  className={"btn btn-error btn-sm"}
                >
                  Remove
                </button>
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
