import SearchBox from "./search-box";
import {MultiSearchResult} from "meilisearch";
import React, {useEffect, useState} from "react";
import structuredClone from "@ungap/structured-clone";
import _ from "lodash";
import {AudienceSegmentType} from "../models/models";
import {useGetAudienceSizeMutation} from "../store/apiSlice";
import {ToastContainer} from "react-toastify";

export type AudienceSelectorSelectedItem = {
    id: string
    indexUid: string
    type: string
    description: string
}
function showIndexDescription(indexUid: string) {
    if (indexUid === "products-audience-builder") return "Event"
    else if (indexUid === "participants-audience-builder") return "Comic"
    else if (indexUid === "venues-audience-builder") return "Venue"
}

function getAudienceSegmentType(indexUid: string): AudienceSegmentType {
    if (indexUid === "products-audience-builder") return AudienceSegmentType.PRODUCT
    else if (indexUid === "participants-audience-builder") return AudienceSegmentType.PARTICIPANT
    else if (indexUid === "venues-audience-builder") return AudienceSegmentType.VENUE
    throw new Error("could not find type for " + indexUid)
}

function showAdditionalContext(hit: any, indexUid: string) {
    if (indexUid === "products-audience-builder") return " - " + hit.location
    return ""
}
type AudienceBuilderProps = {
    onSuccess: (items: AudienceSelectorSelectedItem[], name: string) => void
    onCancel: () => void
}
export default function AudienceBuilder({onSuccess, onCancel}: AudienceBuilderProps) {
    const [selected, setSelected] = useState<AudienceSelectorSelectedItem[]>([])
    const [audienceSize, setAudienceSize] = useState(0)
    const [name, setName] = useState("")
    const [getAudienceSize] = useGetAudienceSizeMutation()
    useEffect(() => {
        if (selected.length === 0) {
            setAudienceSize(0)
            return
        }
        async function load() {
            const payload = selected.map(s => ({id: s.id, type: getAudienceSegmentType(s.indexUid)}))
            setAudienceSize(await getAudienceSize(payload).unwrap())
        }
        load()
    }, [selected]);

    const createAudience = () => {
        onSuccess(selected, name)
        onCancel()
    }
    return <>
        <SearchBox
            key={selected.length}
            indexes={["products-audience-builder", "venues-audience-builder", "participants-audience-builder"]}
            searchResultItemsRenderer={(items: MultiSearchResult<any>[]) => {
                const newItems = items.map(i => ({ indexUid: i.indexUid, hits: i.hits }))
                return <div>
                    {newItems.map( (newItem, index) => {
                        {return newItem.hits.map( (hit, hitIndex) => (<li
                                key={`${index}-${hitIndex}`}
                                tabIndex={index + hitIndex + 1}
                                className="w-full"
                            >
                                <button onClick={() => {
                                    setSelected(s => {
                                        const newSelected = structuredClone(s)
                                        newSelected.push({id: hit.id, indexUid: newItem.indexUid, type: getAudienceSegmentType(newItem.indexUid), description: hit.description})
                                        return _.uniqBy(newSelected, (n) => n.id)
                                    })
                                }}>
                                    <div className={"flex flex-col"}>
                                        <div>{hit.description} {showAdditionalContext(hit, newItem.indexUid)}</div>
                                        <div><span className={"font-semibold"}>{showIndexDescription(newItem.indexUid)}</span></div>
                                    </div>
                                </button>
                            </li>
                        ) )}
                    } )}
                </div>
            } }/>
        <div className={"mt-6 gap-2"}>
            {audienceSize !== 0 && <div>Audience size is {audienceSize}</div>}
        {selected.map(s => <div key={s.id} className={"badge badge-primary p-4 text-lg m-1"}>
            {s.description} - {showIndexDescription(s.indexUid)}
        </div>)}
                <input className={"w-full input input-bordered"} type={"text"} onChange={(e) => setName(e.target.value)} placeholder={"Name for this audience"}/>
                <div className={"flex justify-center border p-4 m-4 gap-x-2"}>
                <button className={"btn"} type={"button"} onClick={() => onCancel()}>Cancel</button>
                <button type={"button"} className={"btn btn-primary"} onClick={() => createAudience()}>Create Audience</button>
            </div>
        </div>
        <ToastContainer/>
    </>


}
