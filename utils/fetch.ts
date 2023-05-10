export async function get(url: string) {
    const absoluteUrl = `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}${url}`
    const res = (await fetch(absoluteUrl, {
        credentials: 'include',
        headers: {Authentication: `Bearer ${process.env.NEXT_PUBLIC_JWT_TOKEN}`}
    }))

    return await res.json()
}