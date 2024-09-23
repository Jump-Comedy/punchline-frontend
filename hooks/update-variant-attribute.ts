import { useErrorHandler } from "@hooks/error-handler";
import { useUpdateVariantAttributeMutation } from "@store/apiSlice";

export type UpdateVariantAttributeHookProps = {
  variant_id: string;
  onSave?: () => void;
};

export default function useUpdateVariantAttribute({
  variant_id,
  onSave,
}: UpdateVariantAttributeHookProps) {
  const [updateVariantAttribute] = useUpdateVariantAttributeMutation();

  const saveVariantAttribute = useErrorHandler(
    async (values: { name: string; value: string | null }) => {
      await updateVariantAttribute({
        variant_id,
        ...values,
      }).unwrap();
      if (onSave) {
        onSave();
      }
    },
    { successMessage: "Saved successfully" },
  );

  return { saveVariantAttribute };
}
