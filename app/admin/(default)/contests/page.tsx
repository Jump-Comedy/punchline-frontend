"use client"
import TableActionHeader from "../../../../components/tables/table-action-header";
import TableColumn from "../../../../components/tables/table-column";
import TableWrapper from "../../../../components/tables/table-wrapper";
import {useGetContestsQuery} from "../../../../store/apiSlice";
import EmptyListState from "../../../../components/empty-list-state";
import TableLink from "../../../../components/tables/table-link";
import QrCode from "../../../../components/qr-code";

export default function Page() {

    const {data: contests} = useGetContestsQuery()

    if (!contests) return <div>Loading...</div>
    return <>
        <TableActionHeader
            linkHref={"/admin/contests/create"}
            linkText={"Create Contest"}
            title={"Contests"}
            description={"Contests are a great way for audiences to have fun while increasing your marketing reach."}/>

        {contests.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Game</TableColumn>
            <TableColumn heading={true}>Winners</TableColumn>
            <TableColumn heading={true}>Entries</TableColumn>
            <TableColumn heading={true}>Account</TableColumn>
            <TableColumn heading={true}>Mailing List</TableColumn>
            <TableColumn heading={true}>Download QR Code</TableColumn>
            </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                {contests.map(c => <tr key={c.id}>
                    <TableColumn><TableLink href={`/admin/contests/${c.id}/edit`}>{c.name}</TableLink></TableColumn>
                    <TableColumn>{c.contestGames.map(cg => cg.game.name)}</TableColumn>
                    <TableColumn><TableLink href={`/admin/contests/${c.id}/winners`}>Winners</TableLink></TableColumn>
                    <TableColumn><TableLink href={`/admin/contests/${c.id}/entries`}>Entries</TableLink></TableColumn>
                    <TableColumn>{c.account.name}</TableColumn>
                    <TableColumn>{c.mailingList?.providerList.name}</TableColumn>
                    <TableColumn><QrCode downloadLinkText={'Download'} showLinkOnly={true} data={"https://www.google.com"} fileNameWithoutExtension={"link"}/></TableColumn>
                </tr>)}
                </tbody>

                </TableWrapper> : <EmptyListState list={contests} message={"No contests exist."}/>}
    </>


}