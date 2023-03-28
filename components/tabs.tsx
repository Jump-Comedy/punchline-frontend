import Link from "next/link";

type TabsProps = {
    tabs: Tab[]
}
export type Tab = {
    id?: string
    href: string
    active?: boolean
    name: string
}

export default function Tabs({tabs}: TabsProps) {
    return <div className="tabs flex flex-nowrap w-full mb-10">
        {tabs.map( (t, i) => <Link key={i} href={t.href} className={`whitespace-nowrap shrink tab tab-lg tab-lifted ${t.active ? 'tab-active' : ''}`}>{t.name}</Link>)}
    </div>
}