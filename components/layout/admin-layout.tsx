"use client";
import { Fragment, useEffect, useState } from "react";
import { Dialog, Menu, Transition } from "@headlessui/react";
import { CalendarIcon, MenuAlt2Icon, XIcon } from "@heroicons/react/outline";
import Messages from "../messages";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AdminUserMenu from "../admin-menu-icon";
import { Privileges, ROLE_ADMIN, useAdminUser } from "../../hooks/admin-user";
import { classNames } from "../../models/models";
import { CurrencyDollarIcon } from "@heroicons/react/solid";
import Image from "next/image";
import {
  FaAddressCard,
  FaBuysellads,
  FaCartPlus,
  FaChair,
  FaEnvelopeSquare,
  FaFileInvoice,
  FaGamepad,
  FaGift,
  FaMailBulk,
  FaPeopleArrows,
  FaPoll,
  FaQrcode,
  FaSearch,
  FaShoppingCart,
  FaStar,
  FaStore,
  FaTag,
  FaTh,
  FaUsers,
} from "react-icons/fa";
import { PageName } from "../page-name";
import FeedbackForm from "../feedback-form";
import { useAppDispatch } from "../../store/store";
import { initializeAccounts, selectAccount } from "../../store/account-slice";
import AccountSelector from "../account-selector";
import { useSelector } from "react-redux";
import { FaCode, FaCube, FaHouse, FaPersonRunning } from "react-icons/fa6";
import useLogoutAdminUser from "@hooks/logout-admin-user";
import _ from "lodash";
import useLiveViewUrl from "@hooks/create-liveview-url";

type NavGroup = {
  id: string;
  name: string;
  items: NavItem[];
  order: number;
};
type NavItem = {
  name: string;
  href: string;
  icon: any;
  current: boolean;
  roles?: string[];
  privileges?: string[];
  classNames?: string;
  group?: NavGroup;
  is_live_view?: boolean;
};

type AdminLayoutProps = {
  children: any;
  pageName?: string;
};

const event_group: NavGroup = {
  id: "event",
  name: "Events",
  order: 2,
  items: [],
};

const marketing_group: NavGroup = {
  id: "marketing",
  name: "Marketing",
  order: 4,
  items: [],
};

const sales_orders_group: NavGroup = {
  id: "sales-orders",
  name: "Sales & Orders",
  order: 3,
  items: [],
};

const dashboard_group: NavGroup = {
  id: "dashboard",
  name: "Dashboard",
  order: 1,
  items: [],
};

const getNav = (): NavItem[] => [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
    icon: FaHouse,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL, Privileges.SCANNER],
    group: dashboard_group,
  },
  {
    name: "Manage Events",
    href: "/live/events",
    icon: CalendarIcon,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL, Privileges.MANAGER],
    group: event_group,
    is_live_view: true,
  },
  {
    name: "Orders",
    href: "/live/orders",
    icon: FaFileInvoice,
    is_live_view: true,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: sales_orders_group,
  },
  {
    name: "Find Order",
    href: "/admin/analytics/orders/find",
    icon: FaSearch,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: sales_orders_group,
  },
  {
    name: "My Profile",
    href: "/admin/comic/profile/edit",
    icon: FaAddressCard,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
  },
  {
    name: "Digital Products (Beta)",
    href: "/admin/digital-products",
    icon: FaCube,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL, Privileges.SCANNER],
  },
  {
    name: "Payments",
    href: "/live/payment-destinations",
    is_live_view: true,
    icon: CurrencyDollarIcon,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: sales_orders_group,
  },
  {
    name: "Refunds",
    href: "/admin/refunds/requested",
    icon: FaFileInvoice,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: sales_orders_group,
  },
  {
    name: "Email Campaigns",
    href: "/admin/marketing/campaigns",
    icon: FaEnvelopeSquare,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: marketing_group,
  },
  {
    name: "Mailing List",
    href: "/admin/marketing/lists",
    icon: FaMailBulk,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: marketing_group,
  },
  {
    name: "Promo Codes",
    href: "/admin/discounts",
    icon: FaTag,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: marketing_group,
  },
  {
    name: "Scan Tickets",
    href: "/admin/scan-tickets",
    icon: FaQrcode,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL, Privileges.SCANNER, Privileges.MANAGER],
    group: event_group,
  },
  {
    name: "Categories",
    href: "/admin/categories",
    icon: FaTh,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: event_group,
  },
  {
    name: "Brands & Pages (Beta)",
    href: "/admin/brands",
    icon: FaTh,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: marketing_group,
  },
  {
    name: "Gift Cards & Passes",
    href: "/admin/gift-cards",
    icon: FaGift,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: event_group,
  },
  {
    name: "Checkout Fields",
    href: "/admin/checkout-fields",
    icon: FaCartPlus,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: sales_orders_group,
  },
  {
    name: "Ad Campaigns (Beta)",
    href: "/admin/ad-campaigns",
    icon: FaBuysellads,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: marketing_group,
  },
  {
    name: "Gig Sheets",
    href: "/admin/gig-sheets",
    icon: FaEnvelopeSquare,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: event_group,
  },
  {
    name: "Reviews",
    href: "/admin/reviews",
    icon: FaStar,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: event_group,
  },
  {
    name: "Referrals",
    href: "/admin/referrals/payable-amounts",
    icon: FaPeopleArrows,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: marketing_group,
  },
  {
    name: "Contests",
    href: "/admin/contests/",
    icon: FaGamepad,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: marketing_group,
  },
  {
    name: "Seating Charts",
    href: "/admin/seating-charts/",
    icon: FaChair,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: event_group,
  },
  {
    name: "Abandoned Carts",
    href: "/admin/carts/abandoned",
    icon: FaShoppingCart,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: sales_orders_group,
  },
  {
    name: "Surveys",
    href: "/admin/surveys",
    icon: FaPoll,
    current: false,
    roles: [ROLE_ADMIN],
    privileges: [Privileges.FULL],
    group: marketing_group,
  },
  {
    name: "Accounts",
    href: "/admin/accounts/",
    icon: FaFileInvoice,
    current: false,
    roles: [ROLE_ADMIN],
  },
  {
    name: "Cities",
    href: "/admin/cities",
    icon: FaUsers,
    current: false,
    roles: [ROLE_ADMIN],
  },
  {
    name: "Manage Venues",
    href: "/admin/venues",
    icon: FaStore,
    current: false,
    roles: [ROLE_ADMIN],
  },
  {
    name: "Users",
    href: "/admin/whack",
    icon: FaUsers,
    current: false,
    roles: [ROLE_ADMIN],
  },
  {
    name: "Venue Manager",
    href: "/admin/venue-manager",
    icon: FaStore,
    current: false,
    privileges: [Privileges.FULL],
    roles: [ROLE_ADMIN],
  },
  {
    name: "Widgets",
    href: "/admin/widgets",
    icon: FaCode,
    current: false,
    privileges: [Privileges.FULL],
    roles: [ROLE_ADMIN],
    group: event_group,
  },
  {
    name: "Event Performance",
    href: "/live/events/performance",
    is_live_view: true,
    icon: FaPersonRunning,
    current: false,
    privileges: [Privileges.FULL],
    roles: [ROLE_ADMIN],
    group: event_group,
  },
];
function createNavGroups(navItems: NavItem[]): NavGroup[] {
  const grouped = _.groupBy(
    navItems,
    (item) => item.group?.id || "miscellaneous",
  );

  // Map grouped items to NavGroups, including order and sorting by it
  const navGroups = _.map(grouped, (items, id) => ({
    id,
    name: items[0].group?.name || "Miscellaneous",
    items,
    order: items[0].group?.order || Infinity, // Default to a high number if no order is set
  }));

  // Sort groups by the 'order' field in ascending order
  return _.sortBy(navGroups, "order");
}
export default function AdminLayout({ children, pageName }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { loggedIn, hasRole, hasPrivilege, hasFullPrivilege } = useAdminUser();
  const { logout } = useLogoutAdminUser();
  const pathname = usePathname() as string;
  const dispatch = useAppDispatch();
  const account = useSelector(selectAccount);
  const [groups, setGroups] = useState<NavGroup[]>([]);
  const nav = getNav();
  const { createLiveViewUrl } = useLiveViewUrl();

  useEffect(() => {
    if (!loggedIn) return;
    dispatch(initializeAccounts());
  }, [loggedIn, dispatch]);

  useEffect(() => {
    if (!account) return;
    const filteredNav = nav.filter(
      (item) => hasRole(item.roles) || hasPrivilege(item.privileges),
    );
    const withActiveSelected = filteredNav.map((fn) => {
      if (pathname === "/admin/events/create") {
        return fn;
      } else {
        const firstTwoSegments = fn.href.split("/");
        firstTwoSegments.length = 3;
        return {
          ...fn,
          current: pathname.startsWith(firstTwoSegments.join("/")),
        };
      }
    });
    setGroups(createNavGroups(withActiveSelected));
  }, [account]);

  return (
    <>
      {createLiveViewUrl && loggedIn && (
        <div>
          <Transition.Root show={sidebarOpen} as={Fragment}>
            <Dialog
              as="div"
              className="fixed inset-0 flex z-40 md:hidden"
              onClose={setSidebarOpen}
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
                <Dialog.Overlay className="fixed inset-0 bg-gray-600 bg-opacity-75" />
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
                <div className="relative flex-1 flex flex-col max-w-xs w-full pt-5 pb-4 bg-gray-800">
                  <Transition.Child
                    as={Fragment}
                    enter="ease-in-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in-out duration-300"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <div className="absolute top-0 right-0 -mr-12 pt-2">
                      <button
                        type="button"
                        className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                        onClick={() => setSidebarOpen(false)}
                      >
                        <span className="sr-only">Close sidebar</span>
                        <XIcon
                          className="h-6 w-6 text-white"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </Transition.Child>
                  <div className="flex-shrink-0 flex items-center px-4">
                    <Link target={"_blank"} href={"https://www.jumpcomedy.com"}>
                      <Image
                        className="h-8 w-auto"
                        width={492}
                        height={99}
                        src="https://i.imgur.com/mhLuCTV.png"
                        alt="Jump Comedy Admin"
                      />
                    </Link>
                  </div>
                  <div className="mt-5 flex-1 h-0 overflow-y-auto">
                    <nav className="px-2 space-y-1">
                      {groups.map((g) => (
                        <div key={`${g.id}-mobile`}>
                          {g.items?.length > 1 && (
                            <div
                              className={
                                "text-white font-medium text-sm mt-2 mb-1"
                              }
                            >
                              {g.name}
                            </div>
                          )}
                          {g.items?.map((item) => (
                            <Link
                              key={item.name}
                              href={
                                item.is_live_view
                                  ? createLiveViewUrl(item.href)
                                  : item.href
                              }
                              onClick={() => setSidebarOpen(false)}
                              className={classNames(
                                item.current
                                  ? "bg-gray-900 text-white"
                                  : "text-gray-300 hover:bg-gray-700 hover:text-white",
                                `group flex items-center px-2 py-1 text-base rounded-md ${item.classNames ? item.classNames : ""}`,
                              )}
                            >
                              <item.icon
                                className={classNames(
                                  item.current
                                    ? "text-gray-300"
                                    : "text-gray-400 group-hover:text-gray-300",
                                  "mr-4 flex-shrink-0 h-6 w-6",
                                )}
                                aria-hidden="true"
                              />
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </nav>
                  </div>
                </div>
              </Transition.Child>
              <div className="flex-shrink-0 w-14" aria-hidden="true">
                {/* Dummy element to force sidebar to shrink to fit close icon */}
              </div>
            </Dialog>
          </Transition.Root>

          {/* Static sidebar for desktop */}
          <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
            {/* Sidebar component, swap this element with another sidebar if you like */}
            <div className="flex-1 flex flex-col min-h-0 bg-gray-800">
              <div className="flex items-center h-16 flex-shrink-0 px-4 bg-gray-900 justify-center">
                <Link target={"_blank"} href={"https://www.jumpcomedy.com"}>
                  <Image
                    className="h-7 w-auto"
                    width={492}
                    height={99}
                    src="https://i.imgur.com/mhLuCTV.png"
                    alt="Jump Comedy Admin"
                  />
                </Link>
              </div>
              <div className="flex-1 flex flex-col overflow-y-auto">
                <nav className="flex-1 px-2 py-4 space-y-1">
                  {groups.map((g) => (
                    <div key={`${g.id}-desktop`}>
                      {g.items?.length > 1 && (
                        <div
                          className={"text-white font-medium text-sm mt-2 mb-2"}
                        >
                          {g.name}
                        </div>
                      )}
                      {g.items?.map((item) => (
                        <a
                          key={item.name}
                          href={
                            item.is_live_view
                              ? createLiveViewUrl(item.href)
                              : item.href
                          }
                          className={classNames(
                            item.current
                              ? "bg-gray-900 text-white"
                              : "text-gray-300 hover:bg-gray-700 hover:text-white",
                            `group flex items-center px-2 py-1 text-xs rounded-md  ${item.classNames ? item.classNames : ""}`,
                          )}
                        >
                          <item.icon
                            className={classNames(
                              item.current
                                ? "text-gray-300"
                                : "text-gray-400 group-hover:text-gray-300",
                              "mr-3 flex-shrink-0 h-3 w-3",
                            )}
                            aria-hidden="true"
                          />
                          {item.name}
                        </a>
                      ))}
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </div>
          <div className="md:pl-64 flex flex-col">
            <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 shadow">
              <button
                type="button"
                className="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 md:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <span className="sr-only">Open sidebar</span>
                <MenuAlt2Icon className="h-6 w-6" aria-hidden="true" />
              </button>
              <div className="bg-white flex-1 px-4 flex justify-between">
                <div className="flex-1 flex"></div>
                <div className="ml-4 flex items-center md:ml-6">
                  <FeedbackForm />
                  <AccountSelector />
                  {/* Profile dropdown */}
                  <Menu as="div" className="ml-3 relative">
                    <div className={"flex"}>
                      <AdminUserMenu />
                    </div>
                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="origin-top-right absolute bg-white right-0 mt-2 w-48 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <Menu.Item key="accountSettings">
                          {({ active }) => (
                            <Link
                              href="/admin/users/settings"
                              className={classNames(
                                active ? "bg-gray-100" : "",
                                "block px-4 py-2 text-sm text-gray-700",
                              )}
                            >
                              User Settings
                            </Link>
                          )}
                        </Menu.Item>
                        {hasFullPrivilege() && (
                          <Menu.Item key="accountSettings">
                            {({ active }) => (
                              <Link
                                href="/admin/accounts/settings"
                                className={classNames(
                                  active ? "bg-gray-100" : "",
                                  "block px-4 py-2 text-sm text-gray-700",
                                )}
                              >
                                Account Settings
                              </Link>
                            )}
                          </Menu.Item>
                        )}
                        {hasFullPrivilege() && (
                          <Menu.Item key="acccountUsers">
                            {({ active }) => (
                              <Link
                                href="/admin/accounts/users"
                                className={classNames(
                                  active ? "bg-gray-100" : "",
                                  "block px-4 py-2 text-sm text-gray-700",
                                )}
                              >
                                Users
                              </Link>
                            )}
                          </Menu.Item>
                        )}
                        <Menu.Item key="logout">
                          {({ active }) => (
                            <a
                              onClick={() => logout()}
                              href="#"
                              className={classNames(
                                active ? "bg-gray-100" : "",
                                "block px-4 py-2 text-sm text-gray-700",
                              )}
                            >
                              Logout
                            </a>
                          )}
                        </Menu.Item>
                      </Menu.Items>
                    </Transition>
                  </Menu>
                </div>
              </div>
            </div>

            <main className="flex-1">
              <div className="py-2">
                <PageName title={pageName} />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                  <div className="py-4">
                    <Messages />
                    <div className="h-96">{children}</div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      )}
    </>
  );
}
