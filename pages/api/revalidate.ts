const handler = async (req: any, res: any) => {
    let {paths, token} = req.body
    if (token !== process.env.ISR_REVALIDATE_TOKEN) {
        return res.status(401).json({ message: 'Invalid token' });
    }
    if (typeof paths === 'string') {
        paths = [paths]
    }
    let atLeastOneRevalidated = false
    res.revalidateTag('globalCache')
    if (paths && paths.length !== 0) {
        for (const p of paths) {
            try {
                await res.revalidate(p);
                atLeastOneRevalidated = true
            } catch (e) {
                console.log(`Could not revalidate path ${p}`)
            }
        }
    }
    return res.json({ revalidated: atLeastOneRevalidated });
}

export default handler