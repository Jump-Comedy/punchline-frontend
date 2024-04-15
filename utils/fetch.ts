export async function get(url: string) {
  const nextConfig =
    process.env.NODE_ENV === "development"
      ? { next: { revalidate: 0 } }
      : { next: { tags: ["globalCache"], revalidate: 3600 * 3 } };
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}${url}`,
    nextConfig,
  );
  return await res.json();
}
