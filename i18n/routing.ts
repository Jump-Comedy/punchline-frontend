import { defineRouting } from "next-intl/routing";

import { createNavigation } from "next-intl/navigation";

// @ts-ignore
export const routing = defineRouting({
  locales: ["en-US", "fr-CA", "nl-NL"],
  defaultLocale: "en-US",
});

export const { Link, getPathname, redirect, usePathname, useRouter } =
  // @ts-ignore
  createNavigation(routing);
