import {useCallback, useState} from "react";
import {Hit, MeiliSearch} from "meilisearch";
import {useRouter} from "next/navigation";
import Autocomplete from "./auto-complete";
const client = new MeiliSearch({
    host: process.env.NEXT_PUBLIC_MEILISEARCH_HOST as string,
    apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY as string,
})

type SearchBoxProps = {
    indexes: string[]
    staticKeywords?: string[]
    matchingStrategy?: "last" | "all"
    getSelectableUrl?: (result: any) => string
    filter?: string
}

export default function SearchBox({indexes, staticKeywords, matchingStrategy, getSelectableUrl, filter}: SearchBoxProps) {
    const router = useRouter()
    const [value, setValue] = useState("");
    const [searchResults, setSearchResults] = useState<Hit<Record<string, any>>[]>([])
    const navigateToSearchResultItem = useCallback((selected: Hit<Record<string, any>>) => {
        if (getSelectableUrl) {
            router.push(getSelectableUrl(selected))
        } else {
            router.push(selected.relativePermalink)
        }
    }, [router])
    const updateSearchResults = useCallback(async (v: string) => {
        const minCharsBeforeSearching = 3
        if (v && v.length >= minCharsBeforeSearching) {
            const result = await client.multiSearch({
                queries: indexes.map(index => (
                        {
                            q: v + (staticKeywords ? ` ${staticKeywords?.join(" ")}` : ""),
                            indexUid: index,
                            matchingStrategy,
                            filter
                        }
                    )
                )
            })
            const searchResults = result.results.flatMap(r => r.hits)
            setSearchResults(searchResults)
        } else {
            setSearchResults([])
        }
        setValue(v)

    }, [])

    return                 <div className="container mx-auto max-w-xl">
        <div className={"mx-1"}>
            <Autocomplete onSelect={navigateToSearchResultItem} value={value} onChange={updateSearchResults} items={searchResults} />
        </div>
    </div>


}
