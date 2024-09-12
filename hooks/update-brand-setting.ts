import { useErrorHandler } from "@hooks/error-handler";
import { useUpdateBrandSettingMutation } from "@store/adsSlice";

export default function useUpdateBrandSetting({
  brand_id,
  onSave,
}: {
  brand_id: number;
  onSave: () => void;
}) {
  const [update] = useUpdateBrandSettingMutation();

  const updateBrandSetting = useErrorHandler(
    async (values) => {
      await update({
        value: values.value,
        name: values.name,
        brand_id: brand_id,
      }).unwrap();
      onSave();
    },
    { successMessage: "Updated setting" },
  );

  return { updateBrandSetting };
}
