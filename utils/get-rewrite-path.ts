export default function getRewritePath(
  root_domain: string,
  hostname: string,
  path: string,
) {
  let rewritePath;
  if (hostname === root_domain) {
    rewritePath = `/b/${hostname}${path}`;
  } else {
    if (path === "/") {
      rewritePath = `/b/${hostname}/b/index`;
    } else if (
      path.startsWith("/e/") ||
      path.startsWith("/store/") ||
      path.startsWith("/join/")
    ) {
      rewritePath = `/b/${hostname}${path}`;
    } else {
      rewritePath = `/b/${hostname}/b${path}`;
    }
  }
  console.log("ROOT: ", root_domain, "HOST: ", hostname, "PATH: ", path);
  return rewritePath;
}
