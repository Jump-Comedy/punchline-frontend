export default function (str: string) {
  return str.replace(
    "</body>",
    '<script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/3.5.3/iframeResizer.contentWindow.js"></script></body>',
  );
}
