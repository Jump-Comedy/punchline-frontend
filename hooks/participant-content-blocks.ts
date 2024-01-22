import {useLazyGetParticipantContentBlocksQuery} from "../store/apiSlice";
import {useEffect, useState} from "react";
import {ParticipantContentBlock} from "../models/models";

export const useParticipantContentBlocks = (participantId: string) => {
    const [getParticipantContentBlocks] = useLazyGetParticipantContentBlocksQuery();
    const [participantContentBlocks, setParticipantContentBlocks] = useState<ParticipantContentBlock[]>()
    const [render, setRender] = useState(0)

    useEffect(() => {
        const load = async () => {
            const result = await getParticipantContentBlocks(participantId).unwrap()
            setParticipantContentBlocks(result)
        }
        load()
    }, [render])

    return {participantContentBlocks, refetch: () => setRender(r => r + 1)}
}
