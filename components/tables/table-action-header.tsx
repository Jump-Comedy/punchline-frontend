import Link from "next/link";
import * as React from "react";

type TableActionHeaderProps = {
  title?: string;
  description: string;
  linkHref?: string;
  linkText?: string;
  onClick?: any;
};
export default function TableActionHeader(props: TableActionHeaderProps) {
  return (
    <div className="sm:flex sm:items-center">
      <div className="sm:flex-auto">
        {props.title && (
          <h1 className="text-xl font-semibold text-gray-900">{props.title}</h1>
        )}
        <p className="mt-2 text-sm text-gray-700">{props.description}</p>
      </div>
      {((props.linkHref && props.linkText) ||
        (props.onClick && props.linkText)) && (
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Link
            onClick={
              props.onClick
                ? (e: any) => {
                    e.preventDefault();
                    props.onClick(e);
                  }
                : () => ""
            }
            href={props.onClick ? "#" : (props.linkHref as string)}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
          >
            {props.linkText}
          </Link>
        </div>
      )}
    </div>
  );
}
