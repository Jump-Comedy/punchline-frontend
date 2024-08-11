import * as React from "react";

export function PageNameNew({
  title,
  children,
}: {
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      {title && (
        <div className={"flex justify-between items-center mb-2 border-b pb-2"}>
          <h2 className="pb-2 text-xl font-semibold leading-7 text-gray-900 sm:truncate sm:text-2xl sm:tracking-tight">
            {title}
          </h2>
          {children}
        </div>
      )}
    </>
  );
}
