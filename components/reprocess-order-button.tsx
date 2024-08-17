import { useReprocessOrderMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { ROLE_ADMIN, useAdminUser } from "@hooks/admin-user";
import ConfirmPromptButton from "@components/confirm-prompt-button";

export default function ReprocessOrderButton({
  id,
  classNames,
}: {
  id: string;
  classNames?: string;
}) {
  const { hasRole } = useAdminUser();

  const [reprocessOrder] = useReprocessOrderMutation();
  const handleReprocessOrder = useErrorHandler(
    async (order_id) => {
      await reprocessOrder(order_id);
    },
    {
      successMessage: "Order reprocessed",
    },
  );
  if (!hasRole || !hasRole(ROLE_ADMIN)) return <></>;
  return (
    <ConfirmPromptButton
      buttonLabel={"Reprocess Order"}
      classNames={classNames}
      onConfirm={() => handleReprocessOrder(id)}
    />
  );
}
