import * as React from "react";

export function PageName({title}: {title?: string}) {
    return         <>{title && <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
        {title}
    </h2>}</>
}