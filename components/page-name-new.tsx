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
        <div className={"flex justify-between items-center mb-4 border-b pb-2"}>
          <h2 className="pb-2 text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            {title}
          </h2>
          {children}
        </div>
      )}
    </>
  );
}
