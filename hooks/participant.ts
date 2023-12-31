import {useLazyGetParticipantUserQuery} from "../store/apiSlice";
import {useEffect, useState} from "react";
import {isParticipant} from "../guards/isParticipant";
import {ParticipantUser} from "../models/models";

export const useParticipant = () => {
    const [getParticipantUser] = useLazyGetParticipantUserQuery();
    const [participant, setParticipant] = useState<ParticipantUser>()
    const [render, setRender] = useState(0)

    useEffect(() => {
        const load = async () => {
            const result = await getParticipantUser().unwrap()
            if (isParticipant(result)) {
                setParticipant(result)
            }
        }
        load()
    }, [getParticipantUser, render])

    return {participant, refetch: () => setRender(r => r + 1)}
}
