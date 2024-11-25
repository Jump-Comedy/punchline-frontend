import { useLogoutAdminUserMutation } from "@store/apiSlice";
import { usePostHog } from "posthog-js/react";

export default function useLogoutAdminUser() {
  const [logoutAdminUser] = useLogoutAdminUserMutation();
  const posthog = usePostHog();

  const logout = async () => {
    logoutAdminUser();
    localStorage.removeItem("accountId");
    localStorage.removeItem("api_token");
    posthog.reset();
    window.location.href = `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/logout`;
  };

  return { logout };
}
