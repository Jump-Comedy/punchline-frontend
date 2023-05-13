import * as React from "react";

type TableColumnProps = {
    hideOnMobile?: boolean
    children: any
    heading?: boolean

}
export default function TableColumn({children, hideOnMobile, heading}: TableColumnProps) {
    if (heading) {
       return <th scope="col" className={hideOnMobile ? 'whitespace-nowrap hidden px-3 py-3.5 text-left text-sm font-semibold text-gray-900 lg:table-cell' : 'whitespace-nowrap px-3 py-3.5 text-left text-sm font-semibold text-gray-900'}>{children}</th>
    } else {
        return <td className={ hideOnMobile ? 'whitespace-nowrap hidden px-3 py-4 text-sm text-gray-500 lg:table-cell' : 'relative whitespace-nowrap py-4 pl-3 pr-4 text-sm font-medium sm:pr-6'}>{children}</td>

    }
}