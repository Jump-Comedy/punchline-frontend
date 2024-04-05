import IframeResizer from "iframe-resizer-react";
import iframeResizerScriptInjector from "../utils/iframe-resizer-script-injector";
import * as React from "react";

export default function AutoResizableIframe({ srcDoc }: { srcDoc: string }) {
  return (
    <IframeResizer
      checkOrigin={false}
      srcDoc={iframeResizerScriptInjector(srcDoc)}
      style={{ width: "1px", minWidth: "100%" }}
    />
  );
}
