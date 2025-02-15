export async function get(url: string) {
  return await internalGet(url, `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}`);
}

export async function amplifyGet(url: string) {
  return await internalGet(
    url,
    `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}`,
  );
}

async function internalGet(url: string, base: string) {
  const nextConfig =
    process.env.NODE_ENV === "development"
      ? { next: { revalidate: 0 } }
      : { next: { tags: ["globalCache"], revalidate: 3600 * 3 } };
  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    try {
      const res = await fetch(`${base}${url}`, nextConfig);
      return await res.json();
    } catch (e: any) {
      attempts++;
      console.log(`Error in fetch ${base}${url}, attempt ${attempts}`, e);

      if (attempts >= maxAttempts) {
        throw e;
      }
    }
  }
}
