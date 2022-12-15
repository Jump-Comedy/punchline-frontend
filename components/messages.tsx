import {useSelector} from "react-redux";
import {selectMessages} from "../store/messages-slice";
import {XCircleIcon} from "@heroicons/react/solid";

export default function Messages() {
    const messages = useSelector(selectMessages);
    if (!messages || messages.length === 0) return <></>
    return <div className="rounded-md bg-red-50 p-4">
        <div className="flex">
            <div className="flex-shrink-0">
                <XCircleIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
            </div>
            <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">There were errors with your submission</h3>
                <div className="mt-2 text-sm text-red-700">
                    <ul role="list" className="list-disc pl-5 space-y-1">
                        {messages.map( (m, i) => <li key={i}>{m}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    </div>

}

