import { revalidateTag, revalidatePath } from 'next/cache';
import {NextResponse} from "next/server";

export async function POST(req: any) {
    const body = await req.json()
    console.log("body is ", body)
    let {paths, token} = body
    console.log("paths ", paths)
    console.log("token ", token)
    console.log("in revalidate ")
    console.log("tokenv ", process.env.ISR_REVALIDATE_TOKEN)
    if (token !== process.env.ISR_REVALIDATE_TOKEN) {
     //   return NextResponse.json({ message: 'Invalid token' });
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
    return NextResponse.json({ revalidated: atLeastOneRevalidated });
}
