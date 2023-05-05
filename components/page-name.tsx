import * as React from "react";

export function PageName({title}: {title?: string}) {
    return <>{title && <div>
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
    </div>}</>
}