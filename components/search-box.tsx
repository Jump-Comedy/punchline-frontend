import {useCallback, useState} from "react";
import {Hit, MeiliSearch} from "meilisearch";
import {useRouter} from "next/navigation";
import Autocomplete from "./auto-complete";
export default function SearchBox() {
    const router = useRouter()
    const [value, setValue] = useState("");
    const [searchResults, setSearchResults] = useState<Hit<Record<string, any>>[]>([])
    const navigateToSearchResultItem = useCallback((selected: Hit<Record<string, any>>) => {
        router.push(selected.relativePermalink)
    }, [])
    const updateSearchResults = useCallback(async (v: string) => {
        const client = new MeiliSearch({
            host: process.env.NEXT_PUBLIC_MEILISEARCH_HOST as string,
            apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY as string,
        })
        const result = await client.multiSearch({
            queries: [
                {
                    indexUid: "products",
                    q: v
                }
            ]
        })
        if (v && v.length > 3) {
            const searchResults = result.results.flatMap(r => r.hits)
            setSearchResults(searchResults)
        }
        setValue(v)

    }, [])

    return                 <div className="container mx-auto max-w-xl">
        <div className={"my-4 mx-1"}>
            <Autocomplete onSelect={navigateToSearchResultItem} value={value} onChange={updateSearchResults} items={searchResults} />
        </div>
    </div>


}