import {useLazyGetParticipantQuery} from "../store/apiSlice";
import {useEffect, useState} from "react";
import {isParticipant} from "../guards/isParticipant";
import {ParticipantUser} from "../models/models";

export const useParticipant = (participantId: string) => {
    const [getParticipant] = useLazyGetParticipantQuery();
    const [participant, setParticipant] = useState<ParticipantUser>()
    const [render, setRender] = useState(0)

    useEffect(() => {
        const load = async () => {
            const result = await getParticipant(participantId).unwrap()
            if (isParticipant(result)) {
                setParticipant(result)
            }
        }
        load()
    }, [getParticipant, render])

    return {participant, refetch: () => setRender(r => r + 1)}
}
