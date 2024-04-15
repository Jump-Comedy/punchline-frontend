import { useGetAccountsQuery } from "../store/apiSlice";
import { Form, Formik } from "formik";
import { useSelector } from "react-redux";
import { SelectInput } from "./forms/select-input";
import * as React from "react";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../store/store";
import {
  AccountStatus,
  selectAccount,
  selectAccountStatus,
  setAccount,
} from "../store/account-slice";

type AccountSelectorValues = {
  id: string;
};
export default function AccountSelector() {
  const { data: accounts = [] } = useGetAccountsQuery();
  const accountStatus = useSelector(selectAccountStatus);
  const dispatch = useAppDispatch();
  const account = useSelector(selectAccount);
  const [showAccountModal, setShowAccountModal] = useState(false);

  useEffect(() => {
    if (accountStatus === AccountStatus.INITIALIZED_NOT_ASSIGNED) {
      setShowAccountModal(true);
    }
  }, [accountStatus]);

  return (
    <>
      <div className={"ml-2 flex gap-x-1"}>
        <div className={"text-sm"}>{account && account.name}</div>
        {accounts.length > 1 && (
          <button
            onClick={() => {
              setShowAccountModal(true);
            }}
            className={"mr-2 text-xs text-gray-500"}
          >
            Change
          </button>
        )}
      </div>
      <Formik
        initialValues={{ id: "" }}
        onSubmit={(values: AccountSelectorValues) => {
          const account = accounts.find((a) => a.id === values.id);
          if (!account) return;
          dispatch(setAccount(account));
          setShowAccountModal(false);
        }}
      >
        {(props) => (
          <Form>
            <div className={`modal ${showAccountModal ? "modal-open" : ""}`}>
              <div className="modal-box w-64">
                <div className="py-4">
                  <div className="mb-3">
                    <SelectInput
                      className="w-full select select-bordered"
                      name="id"
                      optionDisplayField="name"
                      optionValueField="id"
                      defaultDisplay="Choose an Account"
                      options={accounts}
                    />
                  </div>
                </div>
                <div className={"flex gap-x-2 justify-items-end"}>
                  <button
                    type={"button"}
                    onClick={() => setShowAccountModal(false)}
                    className={"btn btn-ghost"}
                  >
                    Cancel
                  </button>
                  <button type={"submit"} className={"btn btn-primary"}>
                    Select
                  </button>
                </div>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
