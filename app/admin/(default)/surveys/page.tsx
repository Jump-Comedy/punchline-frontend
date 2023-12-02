"use client"
import {PageNameNew} from "../../../../components/page-name-new";
import useSurveys from "../../../../hooks/surveys";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableColumn from "../../../../components/tables/table-column";
import Link from "next/link";
import EmptyListState from "../../../../components/empty-list-state";

export default function Page() {
    const surveys = useSurveys()

    if (!surveys) return <div>Loading...</div>
    return <>
    <PageNameNew title={"Surveys"}>
        <button className={"btn btn-primary disabled"}>Create Survey</button>
    </PageNameNew>
        {surveys.length !== 0 ? <TableWrapper>
        <thead className="bg-gray-50">
            <TableColumn heading={true}>
                Title
            </TableColumn>
            <TableColumn heading={true}>
                Link
            </TableColumn>
            <TableColumn heading={true}>
                Results
            </TableColumn>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
        {surveys.map(s => <tr key={s.id}>
            <TableColumn>
                {s.title}
            </TableColumn>
            <TableColumn>
                <Link className={"link"} target={"_blank"} href={`https://www.jumpcomedy.com/surveys/${s.id}`}>Link</Link>
            </TableColumn>
            <TableColumn>
                <Link className={"link"} href={`/admin/surveys/${s.id}/results`}>View Results</Link>
            </TableColumn>
        </tr>)}
        </tbody>
    </TableWrapper> : <EmptyListState list={surveys} message={"No surveys exist"}/>}

    </>


}