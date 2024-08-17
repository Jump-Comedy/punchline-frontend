import { useDeleteOrderCacheMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { ROLE_ADMIN, useAdminUser } from "@hooks/admin-user";

export default function DeleteOrderCache({
  id,
  classNames,
}: {
  id: string;
  classNames?: string;
}) {
  const { hasRole } = useAdminUser();

  const [deleteOrderCache] = useDeleteOrderCacheMutation();
  const handleDeleteOrderCache = useErrorHandler(
    async (order_id) => {
      await deleteOrderCache(order_id);
    },
    {
      successMessage: "Cache deleted",
    },
  );
  if (!hasRole || !hasRole(ROLE_ADMIN)) return <></>;
  return (
    <button className={classNames} onClick={() => handleDeleteOrderCache(id)}>
      Delete Cache
    </button>
  );
}
