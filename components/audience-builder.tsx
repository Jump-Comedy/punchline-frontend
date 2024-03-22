import SearchBox from "./search-box";
import {MultiSearchResult} from "meilisearch";
import React, {useEffect, useState} from "react";
import structuredClone from "@ungap/structured-clone";
import _ from "lodash";
import {AudienceSegmentType} from "../models/models";
import {useGetAudienceSizeMutation} from "../store/apiSlice";

type SelectedItem = {
    id: string
    indexUid: string
    description: string
}
function showIndexDescription(indexUid: string) {
    if (indexUid === "products-audience-builder") return "Event"
    if (indexUid === "participants-audience-builder") return "Comic"
    if (indexUid === "venues-audience-builder") return "Venue"
}

function getAudienceSegmentType(indexUid: string): AudienceSegmentType {
    if (indexUid === "products-audience-builder") return AudienceSegmentType.PRODUCT
    else if (indexUid === "participants-audience-builder") return AudienceSegmentType.PARTICIPANT
    else if (indexUid === "venues-audience-builder") return AudienceSegmentType.VENUE
    throw new Error("could not find type for " + indexUid)
}
export default function AudienceBuilder() {
    const [selected, setSelected] = useState<SelectedItem[]>([])
    const [audienceSize, setAudienceSize] = useState(0)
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
                                        newSelected.push({id: hit.id, indexUid: newItem.indexUid, description: hit.description})
                                        return _.uniqBy(newSelected, (n) => n.id)
                                    })
                                }}>
                                    <div className={"flex flex-col"}>
                                        <div>{hit.description}</div>
                                        <div className={"text-xs text-gray-500"}>{showIndexDescription(newItem.indexUid)}</div>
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

        </div>
    </>


}
