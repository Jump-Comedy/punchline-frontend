import {useLazyGetParticipantContentBlocksQuery, useLazyGetParticipantUserQuery} from "../store/apiSlice";
import {useEffect, useState} from "react";
import {ParticipantContentBlock} from "../models/models";

export const useParticipantContentBlocks = () => {
    const [getParticipantUser] = useLazyGetParticipantUserQuery();
    const [getParticipantContentBlocks] = useLazyGetParticipantContentBlocksQuery();
    const [participantContentBlocks, setParticipantContentBlocks] = useState<ParticipantContentBlock[]>()
    const [render, setRender] = useState(0)

    useEffect(() => {
        const load = async () => {
            const participantUser = await getParticipantUser().unwrap()
            const result = await getParticipantContentBlocks(participantUser.id).unwrap()
            setParticipantContentBlocks(result)
        }
        load()
    }, [getParticipantUser, render])

    return {participantContentBlocks, refetch: () => setRender(r => r + 1)}
}
