export async function get(url: string) {
    // look into this
    const res = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}${url}`,  { next: { tags: ['globalCache'], revalidate: 3600 * 3 } })
    return await res.json()
}