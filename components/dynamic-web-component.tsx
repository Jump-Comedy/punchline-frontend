import React from "react";
import dynamic from "next/dynamic";

interface WebComponentProps {
  tag: string;
  [key: string]: any;
}

export function getPathToWebComponentTagJs(tag: string) {
  return `${process.env.NEXT_PUBLIC_WEB_COMPONENTS_BASE_URL}${process.env.NODE_ENV === "development" ? "/dist" : ""}/components/${tag}.js`;
}

export const DynamicWebComponent = dynamic(
  () =>
    Promise.resolve(({ tag, ...props }: WebComponentProps) => {
      React.useEffect(() => {
        const script = document.createElement("script");
        script.src = getPathToWebComponentTagJs(tag);
        script.type = "module";
        script.onerror = (error) => {
          console.error("Web component script load error", error);
        };

        document.head.appendChild(script);

        return () => {
          if (script.parentNode) {
            document.head.removeChild(script);
          }
        };
      }, [props]);

      return React.createElement(tag, props);
    }),
  {
    ssr: false,
    loading: () => <div>Loading component...</div>,
  },
);
