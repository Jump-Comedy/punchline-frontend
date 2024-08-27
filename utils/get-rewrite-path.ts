export default function getRewritePath(
  root_domain: string,
  hostname: string,
  path: string,
): string {
  let rewritePath;
  console.log("info ", root_domain, hostname, path);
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
    } else if (path === "/index") {
      rewritePath = `/b/${root_domain}`;
    } else {
      rewritePath = `/b/${root_domain}${path}`;
    }
  } else {
    if (path === "/") {
      rewritePath = `/b/${hostname}/b/index`;
    } else if (
      path.startsWith("/e/") ||
      path.startsWith("/d/") ||
      path.startsWith("/store/") ||
      path.startsWith("/x/") ||
      path.startsWith("/p/") ||
      path.startsWith("/join/")
    ) {
      rewritePath = `/b/${hostname}${path}`;
    } else if (path.startsWith("/.well-known/")) {
      rewritePath = `/domains/${hostname}${path}`;
    } else {
      rewritePath = `/b/${hostname}/b${path}`;
    }
  }
  return rewritePath;
}

function skipElements<T>(arr: T[], n: number): T[] {
  // Check if n is greater than the length of the array
  if (n >= arr.length) {
    return [];
  }

  // Use the slice method to skip the first n elements
  return arr.slice(n);
}
