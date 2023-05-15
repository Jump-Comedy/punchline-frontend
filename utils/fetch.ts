export async function get(url: string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}${url}`,  { next: { tags: ['globalCache'] } })
    return await res.json()
}