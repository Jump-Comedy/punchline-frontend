import * as React from "react";

export function Message({message, type}: {message: string, type: string}) {
    return <div className={`mt-4 mb-1 alert alert-${type} shadow-lg`}>
        <div>
            <span>{message}</span>
        </div>
    </div>
}