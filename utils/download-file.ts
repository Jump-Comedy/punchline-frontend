export default async function (
  url: string,
  fileName: string,
  downloadLinkRef: any,
) {
  const link = downloadLinkRef.current;
  link.setAttribute("download", fileName);
  link.setAttribute("href", url);
  link.click();
}
