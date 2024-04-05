import { ToastContainer } from "react-toastify";
import { useAddProductCategoryToAccountMutation } from "../store/apiSlice";
import { FormModes } from "../models/models";
import * as React from "react";
import CategoryFormFields from "./category-form-fields";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

type AddCategoryProps = {
  onClose: () => void;
  onComplete: () => void;
};
export default function AddCategory(props: AddCategoryProps) {
  const [addProductCategoryToAccount] =
    useAddProductCategoryToAccountMutation();

  const createCategoryHandler = useToastErrorHandler(async (values: any) => {
    await addProductCategoryToAccount(values).unwrap();
    props.onComplete();
  }, "Category added");

  return (
    <div className={`modal modal-open`}>
      <ToastContainer />
      <div className="modal-box">
        <h3
          className="text-base font-semibold leading-6 text-gray-900"
          id="modal-title"
        >
          Add Collection
        </h3>
        <CategoryFormFields
          mode={FormModes.CREATE}
          onClose={props.onClose}
          onSubmit={createCategoryHandler}
          initialValues={{
            name: "",
            accountId: "",
            handle: "example",
            description: "",
          }}
          submitButtonText={"Create Category"}
        />
      </div>
    </div>
  );
}
