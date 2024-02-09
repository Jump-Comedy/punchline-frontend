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
    filter?: string
}

export default function SearchBox({indexes, getSelectableUrl, filter}: SearchBoxProps) {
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
            // const result = await client.multiSearch({
            //     queries: indexes.map(index => (
            //             {
            //                 q: v,
            //                 indexUid: index,
            //                 filter
            //             }
            //         )
            //     )
            // })
            const result = {
                "results": [
                    {
                        "indexUid": "products",
                        "hits": [
                            {
                                "id": "prod_01H9NT5K50KXWE6ZNKKZSWZSDM",
                                "title": "Snowed In Comedy Tour - Kelowna, BC",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/clone-of-snowed-in-comedy-tour-21",
                                "dates": "Feb 10, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Kelowna Community Theatre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9NT5QWA0TQGPCFNFEMYXFP4",
                                "title": "Snowed In Comedy Tour - Vernon, BC",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/clone-of-clone-of-snowed-in-comedy-tour",
                                "dates": "Feb 9, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Vernon & District Performing Arts Centre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9NT5W9Y29GPJ11XBXSEGF4R",
                                "title": "Snowed In Comedy Tour - Thunder Bay, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/clone-of-snowed-in-comedy-tour-22",
                                "dates": "Feb 14, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Thunder Bay Community Auditorium",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9NTEDCAC9Z965150SPP6SZY",
                                "title": "Snowed In Comedy Tour - Portage la Prairie, MB",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/clone-of-snowed-in-comedy-tour-23",
                                "dates": "Feb 15, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "William Glesby Centre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9NTEHX4VHFR8GGFS2DACCKM",
                                "title": "Snowed In Comedy Tour - Winnipeg, MB",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/clone-of-snowed-in-comedy-tour-25",
                                "dates": "Feb 17, 2024 7:00 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Gas Station Arts Centre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9NTET0H6XN9WZEVHEBQ08DH",
                                "title": "Snowed In Comedy Tour - Brandon, MB",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/clone-of-clone-of-snowed-in-comedy-tour-2",
                                "dates": "Feb 16, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Western Manitoba Centennial Auditorium",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJE4Y06XF7HV2D9EX0RWNT",
                                "title": "Snowed In Comedy Tour - North Bay, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-17",
                                "dates": "Mar 21, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "The Capitol Centre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJEHYRYTR5PWC8J35CET06",
                                "title": "Snowed In Comedy Tour - Gravenhurst, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-18",
                                "dates": "Mar 20, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Gravenhurst Opera House",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJEN1KBE3QJT0696Y63V1Y",
                                "title": "Snowed In Comedy Tour - Collingwood, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-19",
                                "dates": "Mar 19, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "The Historic Gayety Theatre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJEQNW8BJ9K7VJ8VNHME7K",
                                "title": "Snowed In Comedy Tour - Halifax, NS",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-10",
                                "dates": "Mar 30, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Rebecca Cohn Auditorium",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJETVHKBKGSG5YHPM572YJ",
                                "title": "Snowed In Comedy Tour - Truro, NS",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-9",
                                "dates": "Apr 2, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Marigold Cultural Centre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJEWH4A9T205N4G27R6H3N",
                                "title": "Snowed In Comedy Tour - Belleville, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-13",
                                "dates": "Mar 27, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "The Empire Theatre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJEXYW60WWPEQCT9ZF48DE",
                                "title": "Snowed In Comedy Tour - Greater Sudbury, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-15",
                                "dates": "Mar 23, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Fraser Auditorium",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJEZEX5HJZX8S1F4F0BVSE",
                                "title": "Snowed In Comedy Tour - Ottawa, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-12",
                                "dates": "Mar 28, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Centrepointe",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJF4C2RVMKR0P66F4B9JQK",
                                "title": "Snowed In Comedy Tour - Barrie, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-16",
                                "dates": "Mar 22, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Georgian Theatre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJF69HBG01R2EZAF450ZX1",
                                "title": "Snowed In Comedy Tour - Peterborough, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-14",
                                "dates": "Mar 26, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Showplace Performance Centre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XJF7NDQJMETFR9XWN4X69D",
                                "title": "Snowed In Comedy Tour - Cornwall, ON",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-11",
                                "dates": "Mar 29, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Aultsville Theatre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XKGR6CVJD6R2Y7Z67Q5WDE",
                                "title": "Snowed In Comedy Tour - Moncton, NB",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-7",
                                "dates": "Apr 5, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Théâtre Capitol Theatre",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XKGSYE92NSCHXWC3P28C72",
                                "title": "Snowed In Comedy Tour - Fredericton, NB",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-35",
                                "dates": "Apr 3, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Fredericton Playhouse",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            },
                            {
                                "id": "prod_01H9XKH2R75S0WVHHN85KPFX8P",
                                "title": "Snowed In Comedy Tour - Charlottetown, PE",
                                "description": "The Snowed In Comedy Tour has turned into a Canadian success story, celebrating its fifteenth year. It has now grown to become the biggest comedy tour in Canada. Playing in 70 cities this year, coast to coast. In a market still dominated by American acts, with American TV credits, a small Canadian comedy tour has managed to succeed. Like the Tragically Hip they have done it by touring and making more and more people laugh, year after year.  The tour has now performed in Australia, The US, France, and Switzerland. The tour has received numerous standing ovations. \nFour international comedians come together to create one amazing show with each bringing a unique and hilarious take providing something for everyone. Just for Laughs winner Dan Quinn is joined by the Great Canadian Laugh Off winner, Paul Myrehaug and 6 time Canadian Comedian of the year nominee, Pete Zedlacher. We are proud to announce that Erica Sigurdson with over 70 appearances on the Debaters, will be joining us. Don’t miss out on the comedy show called “Better than the Just for Laughs Tour” and “Delivers a Flurry of Laughs”. \n\n\nErica Sigurdson\n70+ appearances on the Debaters\nWinnipeg Comedy Festival\nJust for Laughs\nHalifax Comedy Festival\n\nPete Zedlacher\n6-time nominee of the Canadian Comedy Award for Best Male Stand-up\nWinner of Sirius XM's Top Comic\n8 appearances at Montreal's Just For Laughs Festival\nHalifax And Winnipeg Comedy Festival\n\nDan Quinn\nWinner of Canadian Competition at Just for Laughs\nOpened for Rob Schneider, Russell Peters\nBest of Fest Moncton Comedy Festival\nTV Special on Check TV, Comedy Network\n\nPaul Myrehaug\nCBC’s the Debaters\n$25,000 Great Canadian Laugh off winner\nJust For Laughs, Comedy Now on CTV\n",
                                "relativePermalink": "/e/snowed-in-comedy-tour-8",
                                "dates": "Apr 4, 2024 7:30 PM",
                                "participants": "Dan Quinn,Pete Zedlacher,Erica Sigurdson,Paul Myrehaug",
                                "venue": "Confederation Centre of the Arts",
                                "accountIdHash": "0b38944ff91ac24a7d85572c824e6505"
                            }
                        ],
                        "query": "snow",
                        "processingTimeMs": 3,
                        "limit": 20,
                        "offset": 0,
                        "estimatedTotalHits": 38
                    }
                ]
            }
            const searchResults = result.results.flatMap(r => r.hits)
            setSearchResults(searchResults)
        } else {
            setSearchResults([])
        }
    }, [])

    return                 <div className="container mx-auto max-w-xl">
        <div className={"mx-1"}>
            <Autocomplete onSelect={navigateToSearchResultItem} onChange={updateSearchResults} items={searchResults} />
        </div>
    </div>


}
