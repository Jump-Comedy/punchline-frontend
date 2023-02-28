const handler = async (req: any, res: any) => {
    const {path, token} = req.body
    if (token !== process.env.ISR_REVALIDATE_TOKEN) {
        return res.status(401).json({ message: 'Invalid token' });
    }
    try {
        await res.revalidate(path);
        return res.json({ revalidated: true });
    } catch (err) {
        return res.status(500).send(`Error revalidating ${err}`);
    }
}

export default handler