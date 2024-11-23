export default function getRewritePath(
  root_domain: string,
  hostname: string,
  mainPath: string,
): string {
  let path = mainPath.substring(6);
  let locale_part = mainPath.substring(0, 6);
  let rewritePath;
  console.log(
    "info ",
    "root_domain ",
    root_domain,
    "hostname",
    hostname,
    "path",
    path,
  );
  if (hostname === root_domain) {
    if (path.startsWith("/b")) {
      let parts = path.split("/");
      if (parts.length === 3) {
        rewritePath = `/b/${parts[2]}/b/index`;
      } else if (parts.length === 4) {
        rewritePath = `/b/${parts[2]}/b/${parts[3]}`;
      } else {
        rewritePath = `/b/${parts[2]}/b/index?page=/${skipElements(parts, 3).join("/")}`;
      }
    } else if (path.startsWith("/.well-known/")) {
      rewritePath = `/domains/${hostname}${path}`;
    } else if (path === "/" || path === "/index") {
      rewritePath = `/b/${root_domain}/b/index`;
    } else if (path.startsWith("/admin")) {
      rewritePath = path;
    } else {
      rewritePath = `/b/${root_domain}${path}`;
    }
  } else {
    if (path === "/") {
      rewritePath = `/b/${hostname}/b/index`;
    } else if (
      path.startsWith("/e/") ||
      path.startsWith("/store/") ||
      path.startsWith("/x/") ||
      path.startsWith("/p/") ||
      path.startsWith("/join/")
    ) {
      rewritePath = `/b/${hostname}${path}`;
    } else if (path.startsWith("/admin")) {
      rewritePath = path;
    } else if (path.startsWith("/.well-known/")) {
      rewritePath = `/domains/${hostname}${path}`;
    } else {
      const is_slash = path.startsWith("/?");
      rewritePath = `/b/${hostname}/b${is_slash ? "/index" : ""}${path}`;
    }
  }
  if (path.startsWith("/.well-known")) {
    return rewritePath;
  } else {
    return `${locale_part}${rewritePath}`;
  }
}

function skipElements<T>(arr: T[], n: number): T[] {
  // Check if n is greater than the length of the array
  if (n >= arr.length) {
    return [];
  }

  // Use the slice method to skip the first n elements
  return arr.slice(n);
}
