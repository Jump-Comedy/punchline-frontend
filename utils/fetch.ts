export async function get(url: string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}${url}`)
    return await res.json()
}