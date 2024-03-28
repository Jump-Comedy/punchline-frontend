"use client";

import {Fragment, useEffect, useState} from 'react'
import {Dialog, Menu, Transition} from '@headlessui/react'
import {CalendarIcon, MenuAlt2Icon, XIcon,} from '@heroicons/react/outline'
import Messages from "../messages";
import Link from "next/link";
import {useLogoutAdminUserMutation} from "../../store/apiSlice";
import {usePathname, useRouter} from "next/navigation";
import AdminUserMenu from "../admin-menu-icon";
import {Privileges, ROLE_ADMIN, useAdminUser} from "../../hooks/admin-user";
import {classNames} from "../../models/models";
import {CurrencyDollarIcon} from "@heroicons/react/solid";
import Head from "next/head";
import Image from "next/image"
import {
    FaAddressCard,
    FaChair,
    FaEnvelopeSquare,
    FaFileInvoice,
    FaGamepad,
    FaGift,
    FaMicrophone,
    FaPoll,
    FaQrcode,
    FaRegCalendarPlus,
    FaShoppingCart,
    FaStar,
    FaStore,
    FaTag,
    FaTh,
    FaUsers
} from "react-icons/fa";
import {PageName} from "../page-name";
import FeedbackForm from "../feedback-form";
import {useAppDispatch} from "../../store/store";
import {initializeAccounts, selectAccount} from "../../store/account-slice";
import AccountSelector from "../account-selector";
import {useSelector} from "react-redux";
import {usePostHog} from "posthog-js/react";

type NavItem = {
    name: string
    href: string
    icon: any
    current: boolean
    roles?: string[]
    privileges?: string[]
    classNames?: string
}

type AdminLayoutProps = {
    children: any;
    pageName?: string
}

const nav: NavItem[] = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: FaRegCalendarPlus, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL, Privileges.SCANNER]},
    { name: 'Manage Events', href: '/admin/events/upcoming', icon: CalendarIcon, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL, Privileges.SCANNER]},
    { name: 'Orders', href: '/admin/analytics/orders', icon: FaFileInvoice, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL]},
    { name: 'Comic Profile', href: '/admin/comic/profile/edit', icon: FaAddressCard, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Ad Campaigns', href: '/admin/ad-campaigns', icon: FaAddressCard, current: false, roles: [ROLE_ADMIN], privileges: [] },
    { name: 'Payments', href: '/admin/accounts/payment', icon: CurrencyDollarIcon, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Refunds', href: '/admin/refunds/requested', icon: FaFileInvoice, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Campaigns', href: '/admin/marketing/campaigns', icon: FaEnvelopeSquare, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Promo Codes', href: '/admin/discounts', icon: FaTag, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Scan Tickets', href: '/admin/scan-tickets', icon: FaQrcode, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL, Privileges.SCANNER] },
    { name: 'Categories', href: '/admin/categories', icon: FaTh, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL]},
    { name: 'Gift Cards', href: '/admin/gift-cards', icon: FaGift, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Automations', href: '/admin/automations', icon: FaTh, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Gig Sheets', href: '/admin/gig-sheets', icon: FaEnvelopeSquare, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Reviews', href: '/admin/reviews', icon: FaStar, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Referrals', href: '/admin/referrals/payable-amounts', icon: FaStar, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Contests', href: '/admin/contests/', icon: FaGamepad, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Seating Charts', href: '/admin/seating-charts/', icon: FaChair, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Abandoned Carts', href: '/admin/carts/abandoned', icon: FaShoppingCart, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Surveys', href: '/admin/surveys', icon: FaPoll, current: false, roles: [ROLE_ADMIN], privileges: [Privileges.FULL] },
    { name: 'Accounts', href: '/admin/accounts/', icon: FaFileInvoice, current: false, roles: [ROLE_ADMIN]},
    { name: 'Cities', href: '/admin/cities', icon: FaUsers, current: false, roles: [ROLE_ADMIN] },
    { name: 'Comics', href: '/admin/participants', icon: FaMicrophone, current: false, roles: [ROLE_ADMIN] },
    { name: 'Manage Venues', href: '/admin/venues', icon: FaStore, current: false, roles: [ROLE_ADMIN] },
    { name: 'Users', href: '/admin/whack', icon: FaUsers, current: false, roles: [ROLE_ADMIN] },

]

export default function AdminLayout({children, pageName}: AdminLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const router = useRouter()
    const [navigation, setNavigation] = useState<NavItem[]>([])
    const {loggedIn, hasRole, hasPrivilege, hasFullPrivilege} = useAdminUser()
    const [logoutAdminUser] = useLogoutAdminUserMutation()
    const pathname = usePathname() as string
    const dispatch = useAppDispatch()
    const account = useSelector(selectAccount)
    const posthog = usePostHog()

    useEffect(() => {
        if (!loggedIn) return;
        dispatch(initializeAccounts())
    }, [loggedIn, dispatch])

    useEffect(() => {
        if (!account) return
        setNavigation(() => {
            const filteredNav = nav.filter(item => hasRole(item.roles) || hasPrivilege(item.privileges))
            const withActiveSelected = filteredNav.map(fn =>  {
                if (pathname === '/admin/events/create') {
                    return fn
                } else {
                    const firstTwoSegments = fn.href.split("/")
                    firstTwoSegments.length = 3
                    return {...fn, current: pathname.startsWith(firstTwoSegments.join("/"))}
                }
            })
            return withActiveSelected

        })
    }, [account])

    const logout = async () => {
        await logoutAdminUser()
        posthog.reset()
        router.push("/")
    }
    return (
        <>
            <Head>
                <title>Jump Comedy</title>
            </Head>
            {/*
        This example requires updating your template:

        ```
        <html class="h-full bg-gray-100">
        <body class="h-full">
        ```
      */}
            {loggedIn && <div>
                <Transition.Root show={sidebarOpen} as={Fragment}>
                    <Dialog as="div" className="fixed inset-0 flex z-40 md:hidden" onClose={setSidebarOpen}>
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
                                            <XIcon className="h-6 w-6 text-white" aria-hidden="true" />
                                        </button>
                                    </div>
                                </Transition.Child>
                                <div className="flex-shrink-0 flex items-center px-4">
                                    <Link target={"_blank"} href={"/"}><Image
                                        className="h-8 w-auto"
                                        width={492}
                                        height={99}
                                        src="https://i.imgur.com/mhLuCTV.png"
                                        alt="MJump Comedy Admin"
                                    /></Link>
                                </div>
                                <div className="mt-5 flex-1 h-0 overflow-y-auto">
                                    <nav className="px-2 space-y-1">
                                        {account && navigation.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                onClick={() => setSidebarOpen(false)}
                                                className={classNames(
                                                    item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                                                    `group flex items-center px-2 py-2 text-base font-medium rounded-md ${item.classNames ? item.classNames : ''}`
                                                )}
                                            >
                                                <item.icon
                                                    className={classNames(
                                                        item.current ? 'text-gray-300' : 'text-gray-400 group-hover:text-gray-300',
                                                        'mr-4 flex-shrink-0 h-6 w-6'
                                                    )}
                                                    aria-hidden="true"
                                                />
                                                {item.name}
                                            </Link>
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
                        <div className="flex items-center h-16 flex-shrink-0 px-4 bg-gray-900">
                            <Link target={"_blank"} href={"/"}><Image
                                className="h-8 w-auto"
                                width={492}
                                height={99}
                                src="https://i.imgur.com/mhLuCTV.png"
                                alt="Jump Comedy Admin"
                            /></Link>
                        </div>
                        <div className="flex-1 flex flex-col overflow-y-auto">
                            <nav className="flex-1 px-2 py-4 space-y-1">
                                {account && navigation.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className={classNames(
                                            item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                                            `group flex items-center px-2 py-2 text-sm font-medium rounded-md  ${item.classNames ? item.classNames : ''}`
                                        )}
                                    >
                                        <item.icon
                                            className={classNames(
                                                item.current ? 'text-gray-300' : 'text-gray-400 group-hover:text-gray-300',
                                                'mr-3 flex-shrink-0 h-6 w-6'
                                            )}
                                            aria-hidden="true"
                                        />
                                        {item.name}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>
                <div className="md:pl-64 flex flex-col">
                    <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white shadow">
                        <button
                            type="button"
                            className="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 md:hidden"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <span className="sr-only">Open sidebar</span>
                            <MenuAlt2Icon className="h-6 w-6" aria-hidden="true" />
                        </button>
                        <div className="flex-1 px-4 flex justify-between">
                            <div className="flex-1 flex">

                            </div>
                            <div className="ml-4 flex items-center md:ml-6">
                                <FeedbackForm/>
                                <AccountSelector/>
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
                                        <Menu.Items className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                                            <Menu.Item key="accountSettings">
                                                {({ active }) => (
                                                    <Link
                                                        href="/admin/users/settings"
                                                        className={classNames(
                                                            active ? 'bg-gray-100' : '',
                                                            'block px-4 py-2 text-sm text-gray-700'
                                                        )}
                                                    >
                                                        User Settings
                                                    </Link>
                                                )}
                                            </Menu.Item>
                                            {hasFullPrivilege() && <Menu.Item key="accountSettings">
                                                {({ active }) => (
                                                    <Link
                                                        href="/admin/accounts/settings"
                                                        className={classNames(
                                                            active ? 'bg-gray-100' : '',
                                                            'block px-4 py-2 text-sm text-gray-700'
                                                        )}
                                                    >
                                                        Account Settings
                                                    </Link>
                                                )}
                                            </Menu.Item>}
                                            {hasFullPrivilege() && <Menu.Item key="acccountUsers">
                                                {({ active }) => (
                                                    <Link
                                                        href="/admin/accounts/users"
                                                        className={classNames(
                                                            active ? 'bg-gray-100' : '',
                                                            'block px-4 py-2 text-sm text-gray-700'
                                                        )}
                                                    >
                                                        Users
                                                    </Link>
                                                )}
                                            </Menu.Item>}
                                                <Menu.Item key="logout">
                                                    {({ active }) => (
                                                        <a
                                                            onClick={logout}
                                                            href="#"
                                                            className={classNames(
                                                                active ? 'bg-gray-100' : '',
                                                                'block px-4 py-2 text-sm text-gray-700'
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
                        <div className="py-6">
                            <PageName title={pageName}/>
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                                 <div className="py-4">
                                    <Messages/>
                                    <div className="h-96">
                                        {children}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>}
        </>
    )
}
