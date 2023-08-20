import { revalidateTag, revalidatePath } from 'next/cache';

const handler = async (req: any, res: any) => {
    let {paths, token} = req.body
    console.log("in revalidaet")
    if (token !== process.env.ISR_REVALIDATE_TOKEN) {
        return res.status(401).json({ message: 'Invalid token' });
    }
    console.log("token is valid")
    if (typeof paths === 'string') {
        paths = [paths]
    }
    let atLeastOneRevalidated = false
    try {
        console.log("Revalidating tag")
        await revalidateTag('globalCache')
        console.log("Tag revalidated")
    } catch (e: any) {
        console.log("Could not validate using tag ", e)
    }

    if (paths && paths.length !== 0) {
        for (const p of paths) {
            try {
                console.log("Revalidating ", p)
                await revalidatePath(p)
                console.log("Revalidated ", p)
                atLeastOneRevalidated = true
            } catch (e) {
                console.log(`Could not revalidate path ${p}`, e)
            }
        }
    }
    return res.json({ revalidated: atLeastOneRevalidated });
}

export default handler