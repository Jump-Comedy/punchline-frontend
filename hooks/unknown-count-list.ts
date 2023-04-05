import {useEffect, useState} from "react";

export type UnknownCountInput = {
    offset?: string
}

export type UnknownCountList<T> = {
    items: T[]
    hasMore: boolean
    offsetField: string
}

type UnknownCountListProps = {
    loadItems: () => (input: UnknownCountInput) => Promise<UnknownCountList<any>>
    dependencies?: []
}

export const defaultUnknownListInput: UnknownCountInput = {
    offset: undefined
}

export function useUnknownCountList( {loadItems, dependencies = []}: UnknownCountListProps) {

    const [offset, setOffset] = useState("")
    const [items, setItems] = useState<any[]>()

    const paginate = async (input: UnknownCountInput) => {
        const func = loadItems()
        const list = await func(input.offset === "" ? defaultUnknownListInput : {offset: input.offset})
        if (list && list.items) {
            setItems(list.items)
            if (list.hasMore) {
                setOffset(list.items[list.items.length-1][list.offsetField])
            } else {
                setOffset("")
            }
        }
    }
    useEffect(() => {
        paginate(defaultUnknownListInput)
    }, [].concat(dependencies))

    return {offset, items, paginate}
}