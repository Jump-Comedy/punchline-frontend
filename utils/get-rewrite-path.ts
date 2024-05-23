import _ from "lodash";

export default function getRewritePath(
  root_domain: string,
  hostname: string,
  path: string,
) {
  let rewritePath;
  if (hostname === root_domain) {
    const parts = extractPartsIfBrandIsDomain(path);
    if (!parts) {
      rewritePath = `/b/${hostname}${path}`;
    } else {
      rewritePath = `/b/${parts.term}/b${parts.remainingPath === "/" ? "/index" : parts.remainingPath}`;
    }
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
  return rewritePath;
}

function extractPartsIfBrandIsDomain(
  path: string,
): { term: string; remainingPath: string } | null {
  // Ensure the input starts with /b
  if (!path.startsWith("/b")) {
    return null;
  }

  // Split the path by slashes
  const parts = path.split("/");

  // Ensure there are at least three parts ('' for leading slash, first term, second term)
  if (parts.length < 3) {
    return null;
  }

  // Get the term in the second position
  const secondTerm = parts[2];

  // Check if the second term contains a period
  if (secondTerm.includes(".")) {
    // Construct the remaining path
    const remainingPath = "/" + parts.slice(3).join("/");
    return {
      term: secondTerm,
      remainingPath: remainingPath || "/", // Ensure the remaining path is at least '/'
    };
  }

  return null;
}
