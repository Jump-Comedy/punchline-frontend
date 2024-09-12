import React, { Fragment, Suspense, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { MenuIcon, XIcon } from "@heroicons/react/outline";
import StoreNav from "../store-nav";
import Messages from "../messages";
import { useLazyGetCustomerUserQuery } from "@store/apiSlice";
import { useAppDispatch } from "@store/store";
import { Customer, MenuItem } from "@models/models";
import { setCustomer } from "@store/user-slice";
import { useStoreUser } from "@hooks/store-user";
import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";
import {
  BRAND_THEME_SETTING_KEYS,
  selectBrand,
  selectBrandThemeSetting,
} from "@store/site-slice";
import SeatSelector from "../seat-selector";
import PosActivatedMessage from "../pos-activated-message";
import CartCompleteError from "../cart-complete-error";
import { usePostHog } from "posthog-js/react";
import UtmCampaignDetector from "../utm-campaign-detector";
import Fallback from "../fallback";
import getMenuItemResolvedUrl from "@utils/get-menu-item-resolved-url";
import getMenuItemResolvedLabel from "@utils/get-menu-item-resolved-label";
import ReferrerDetector from "@components/referrer-detector";

export default function StoreLayout({ children }: any) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { loggedIn } = useStoreUser();
  const [getCustomerUser, getCustomerUserStatus] =
    useLazyGetCustomerUserQuery();
  const dispatch = useAppDispatch();
  const posthog = usePostHog();
  useEffect(() => {
    const load = async () => {
      const result: Customer = (await getCustomerUser()).data as Customer;
      if (result) {
        posthog.identify(result.id, { email: result.email });
        dispatch(setCustomer(result));
      }
    };
    if (!loggedIn) {
      load();
    }
  }, [getCustomerUser, dispatch, loggedIn, posthog]);

  const brand = useSelector(selectBrand);
  const site_background_color = useSelector(
    selectBrandThemeSetting(BRAND_THEME_SETTING_KEYS.site_background_color),
  );
  const menu_link_color = useSelector(
    selectBrandThemeSetting(BRAND_THEME_SETTING_KEYS.menu_link_color),
  );
  const site_text_color = useSelector(
    selectBrandThemeSetting(BRAND_THEME_SETTING_KEYS.site_text_color),
  );
  if (!brand || !site_background_color || !menu_link_color || !site_text_color)
    return <></>;
  return (
    <div
      style={{ backgroundColor: site_background_color, color: site_text_color }}
    >
      <Suspense fallback={<Fallback />}>
        <UtmCampaignDetector />
        <ReferrerDetector />
      </Suspense>
      {/* Mobile menu */}
      <Transition.Root show={mobileMenuOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 flex z-40 lg:hidden"
          onClose={setMobileMenuOpen}
        >
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="transition ease-in-out duration-300 transform"
            enterFrom="-translate-x-full"
            enterTo="translate-x-0"
            leave="transition ease-in-out duration-300 transform"
            leaveFrom="translate-x-0"
            leaveTo="-translate-x-full"
          >
            <div
              style={{ backgroundColor: site_background_color }}
              className={`relative max-w-xs w-full shadow-xl pb-12 flex flex-col overflow-y-auto`}
            >
              <div className="px-4 pt-5 pb-2 flex">
                <button
                  type="button"
                  style={{ color: menu_link_color }}
                  className={`-m-2 p-2 rounded-md inline-flex items-center justify-center`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="sr-only">Close menu</span>
                  <XIcon className={`h-6 w-6`} aria-hidden="true" />
                </button>
              </div>
              <div
                style={{ color: menu_link_color }}
                className={`border-t border-gray-200 py-6 px-4 space-y-6`}
              >
                {brand.pages
                  .filter((p) => p.show_in_menu)
                  .map((page) => (
                    <div
                      key={getMenuItemResolvedLabel(page)}
                      className="flow-root"
                    >
                      <Link
                        onClick={() => setMobileMenuOpen(false)}
                        href={getMenuItemResolvedUrl(brand, page)}
                        className="-m-2 p-2 block font-medium hover:text-black"
                      >
                        {getMenuItemResolvedLabel(page)}
                      </Link>
                    </div>
                  ))}
                {brand.show_find_tickets_menu_item && (
                  <div className="flow-root">
                    <Link
                      onClick={() => setMobileMenuOpen(false)}
                      href={`/store/find-my-tickets`}
                      className="-m-2 p-2 block font-medium hover:text-black"
                    >
                      Find My Tickets
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </Transition.Child>
        </Dialog>
      </Transition.Root>

      <header className="relative z-10">
        <nav aria-label="Top">
          {/* Top navigation */}
          <PosActivatedMessage />
          <SeatSelector />
          <CartCompleteError />
          {/* Secondary navigation */}
          <div>
            <div
              style={{ color: menu_link_color }}
              className={`border-b border-gray-200`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-16 md:h-24 flex items-center justify-between">
                  {/* Logo (lg+) */}
                  <div className="hidden lg:flex lg:items-center">
                    <Link href="/">
                      <span className="sr-only">{brand.name}</span>
                      <Image
                        priority={true}
                        className="h-8 w-auto"
                        src={brand.thumbnail}
                        alt=""
                        width={450}
                        height={100}
                      />
                    </Link>
                  </div>

                  <div className="hidden h-full lg:flex">
                    {brand.pages
                      .filter((p) => p.show_in_menu)
                      .map((page) => (
                        <Link
                          key={getMenuItemResolvedLabel(page)}
                          href={getMenuItemResolvedUrl(brand, page)}
                          className={`flex items-center text-base font-medium hover:text-gray-800 mr-1 ml-5`}
                        >
                          {getMenuItemResolvedLabel(page)}
                        </Link>
                      ))}
                    {brand.show_find_tickets_menu_item && (
                      <Link
                        href={`/store/find-my-tickets`}
                        className={`flex items-center text-base font-medium hover:text-gray-800 mr-1 ml-5`}
                      >
                        Find My Tickets
                      </Link>
                    )}
                  </div>

                  {/* Mobile menu and search (lg-) */}
                  <div className="flex-shrink flex items-center lg:hidden">
                    <button
                      type="button"
                      style={{ color: menu_link_color }}
                      className={`-ml-2 p-2 rounded-md text-gray-400`}
                      onClick={() => setMobileMenuOpen(true)}
                    >
                      <span className="sr-only">Open menu</span>
                      <MenuIcon
                        style={{ color: menu_link_color }}
                        className={`h-6 w-6`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Logo (lg-) */}
                  <Link href="/" className="lg:hidden">
                    <span className="sr-only">JumpComedy.com</span>
                    <Image
                      priority={true}
                      className="h-7 w-auto"
                      src={brand.thumbnail}
                      alt=""
                      width={450}
                      height={100}
                    />
                  </Link>

                  <div className="flex-1 flex items-center justify-end">
                    <div className="flex items-center lg:ml-8">
                      <div className="flow-root">
                        <StoreNav />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <Messages />

        {children}
      </main>

      <footer aria-labelledby="footer-heading">
        <h2 id="footer-heading" className="sr-only">
          Footer
        </h2>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-gray-200">
            <div className="pt-16 pb-20">
              <div className="md:flex md:justify-center">
                <Link href={"/"}>
                  <Image
                    priority={true}
                    width={450}
                    height={100}
                    src={brand.thumbnail}
                    alt=""
                    className="h-8 w-auto"
                  />
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{ color: menu_link_color }}
            className={`py-10 md:flex md:items-center md:justify-between`}
          >
            <div className="flex gap-4">
              <p className="text-sm">
                &copy; {new Date().getFullYear()} All Rights Reserved - A
                Property of My Comedy Tickets Inc.
              </p>
              <a className={"text-sm"} href={"/terms-of-use.html"}>
                Terms of Use
              </a>
              <a className={"text-sm"} href={"/privacy-policy.html"}>
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
