import * as React from "react";

export function PageName({title}: {title?: string}) {
    return <>{title && <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
    </div>}</>
}