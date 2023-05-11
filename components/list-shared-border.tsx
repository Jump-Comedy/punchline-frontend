import {PageName} from "./page-name";

function classNames(...classes: any) {
    return classes.filter(Boolean).join(' ')
}

export default function ListSharedBorder({items}: {items: {title: string, description: string}[]}) {
    return (
        <>
        <PageName title={"Features"}/>
        <div className="rounded-lg bg-gray-200 overflow-hidden shadow divide-y divide-gray-200 sm:divide-y-0 sm:grid sm:grid-cols-2 sm:gap-px">
            {items.map((action, actionIdx) => (
                <div
                    key={action.title}
                    className={classNames(
                        actionIdx === 0 ? 'rounded-tl-lg rounded-tr-lg sm:rounded-tr-none' : '',
                        actionIdx === 1 ? 'sm:rounded-tr-lg' : '',
                        actionIdx === items.length - 2 ? 'sm:rounded-bl-lg' : '',
                        actionIdx === items.length - 1 ? 'rounded-bl-lg rounded-br-lg sm:rounded-bl-none' : '',
                        'relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500'
                    )}
                >
                    <div className="mt-8">
                        <h3 className="text-lg font-medium">

                                <span className="absolute inset-0" aria-hidden="true" />
                                {action.title}
                        </h3>
                        <p className="mt-2 text-sm text-gray-500">
                            {action.description}
                        </p>
                    </div>
                    <span
                        className="pointer-events-none absolute top-6 right-6 text-gray-300 group-hover:text-gray-400"
                        aria-hidden="true"
                    >
          </span>
                </div>
            ))}
        </div>
        </>
    )
}
