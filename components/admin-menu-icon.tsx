import { Menu } from "@headlessui/react";
import { useAdminUser } from "../hooks/admin-user";
import Image from "next/image";

export default function AdminUserMenu() {
  const { picture } = useAdminUser();
  return (
    <Menu.Button className="max-w-xs bg-white flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
      <span className="sr-only">Open user menu</span>

      {picture && (
        <Image
          className="h-8 w-8 rounded-full"
          height={100}
          width={100}
          src={picture}
          alt="Avatar"
        />
      )}
    </Menu.Button>
  );
}
