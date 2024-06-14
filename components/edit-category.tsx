import { ToastContainer } from "react-toastify";
import {
  useGetProductCategoryQuery,
  useUpdateProductCategoryMutation,
} from "@store/apiSlice";
import { FormModes } from "@models/models";
import * as React from "react";
import CategoryFormFields from "./category-form-fields";
import { useErrorHandler } from "@hooks/error-handler";

type EditCategoryProps = {
  categoryId: string;
  onClose: () => void;
  onComplete: () => void;
};
export default function EditCategory(props: EditCategoryProps) {
  const [updateProductCategory] = useUpdateProductCategoryMutation();
  const { data: category } = useGetProductCategoryQuery(props.categoryId);

  const updateCategoryHandler = useErrorHandler(
    async (values: any) => {
      await updateProductCategory({
        ...values,
        productCategoryId: props.categoryId,
      }).unwrap();
      props.onComplete();
    },
    { successMessage: "Category updated" },
  );

  if (!category) return <div>Loading...</div>;
  return (
    <div className={`modal modal-open`}>
      <ToastContainer />
      <div className="modal-box">
        <h3
          className="text-base font-semibold leading-6 text-gray-900"
          id="modal-title"
        >
          Edit Collection
        </h3>
        <CategoryFormFields
          mode={FormModes.UPDATE}
          onClose={props.onClose}
          onSubmit={updateCategoryHandler}
          initialValues={{
            name: category.name,
            accountId: "",
            handle: category.handle,
            description: category.description,
          }}
          submitButtonText={"Update Category"}
        />
      </div>
    </div>
  );
}
