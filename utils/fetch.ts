export async function get(url: string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}${url}`, { cache: 'no-store' })
    return await res.json()
}