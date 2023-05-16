import { revalidateTag, revalidatePath } from 'next/cache';

const handler = async (req: any, res: any) => {
    let {paths, token} = req.body
    if (token !== process.env.ISR_REVALIDATE_TOKEN) {
        return res.status(401).json({ message: 'Invalid token' });
    }
    if (typeof paths === 'string') {
        paths = [paths]
    }
    let atLeastOneRevalidated = false
    try {
        revalidateTag('globalCache')
    } catch (e: any) {
        console.log("Could not validate using unstable tag ", e)
    }
    try {
        res.revalidateTag('globalCache')
    } catch (e: any) {
        console.log("Could not validate using res.revalidateTag ", e)
    }

    if (paths && paths.length !== 0) {
        for (const p of paths) {
            try {
                await res.revalidate(p);
                await revalidatePath(p)
                atLeastOneRevalidated = true
            } catch (e) {
                console.log(`Could not revalidate path ${p}`, e)
            }
        }
    }
    return res.json({ revalidated: atLeastOneRevalidated });
}

export default handler