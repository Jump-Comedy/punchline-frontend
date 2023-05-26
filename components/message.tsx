import * as React from "react";
import {ExclamationIcon} from "@heroicons/react/solid";
import {FaCheck} from "react-icons/fa";

type MessageProps = {
    message: string
    type: string | undefined
    title?: string | undefined
}
export function Message( {message, type, title}: MessageProps) {
    return <>{type === 'success' && <div className="rounded-md bg-green-100 p-4">
        <div className="flex">
            <div className="flex-shrink-0">
                <FaCheck className="h-5 w-5 text-green-400" aria-hidden="true" />
            </div>
            <div className="ml-3">
                {!title && <h3 className="text-sm font-medium text-green-800">{message}</h3>}
                {title && message && <><h3 className="text-sm font-medium text-green-800">{title}</h3>
                <div className="mt-2 text-sm text-green-700">
                    <p>
                        {message}
                    </p>
                </div></>}
            </div>
        </div>
    </div>}
        {type !== "success" && type !== "warning" && <div className="mt-4 mb-1 alert alert-error shadow-lg">
        <div>
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>{message}</span>
        </div>
    </div>}
        {type === 'warning' && <div className="rounded-md bg-yellow-50 p-4">
            <div className="flex">
                <div className="flex-shrink-0">
                    <ExclamationIcon className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                    {title && <h3 className="text-sm font-medium text-yellow-800">{title}</h3>}
                    <div className="mt-2 text-sm text-yellow-700">
                        <p>
                            {message}
                        </p>
                    </div>
                </div>
            </div>
        </div>}


    </>

}