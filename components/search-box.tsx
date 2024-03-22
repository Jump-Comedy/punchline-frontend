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
    getSelectableUrl?: (result: any) => string
    filter?: string,
    onSelect?: (result: any) => void
    searchResultItemRenderer?: (item: any, index: number) => React.ReactNode
}

export default function SearchBox({searchResultItemRenderer, onSelect, indexes, getSelectableUrl, filter}: SearchBoxProps) {
    const router = useRouter()
    const [searchResults, setSearchResults] = useState<Hit<Record<string, any>>[]>([])
    const navigateToSearchResultItem = useCallback((selected: Hit<Record<string, any>>) => {
        if (getSelectableUrl) {
            router.push(getSelectableUrl(selected))
        } else {
            router.push(selected.relativePermalink)
        }
    }, [router, getSelectableUrl])
    const updateSearchResults = useCallback(async (v: string) => {
        const minCharsBeforeSearching = 3
        if (v && v.length >= minCharsBeforeSearching) {
            const result = await client.multiSearch({
                queries: indexes.map(index => (
                        {
                            q: v,
                            indexUid: index,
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
    }, [])

    return                 <div className="container mx-auto max-w-xl">
        <div className={"mx-1"}>
            <Autocomplete searchResultItemRenderer={searchResultItemRenderer} onSelect={onSelect ? onSelect : navigateToSearchResultItem} onChange={updateSearchResults} items={searchResults} />
        </div>
    </div>


}
