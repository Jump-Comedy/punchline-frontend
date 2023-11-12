"use client"
import {PageName} from "../../../../components/page-name";
import TableActionHeader from "../../../../components/tables/table-action-header";
import CreateAutomation from "../../../../components/create-automation";
import {useState} from "react";
import {useAutomations} from "../../../../hooks/automations";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableColumn from "../../../../components/tables/table-column";
import EmptyListState from "../../../../components/empty-list-state";
import Link from "next/link";

export default function Page() {
    const [openAddModal, setOpenAddModal] = useState(false)
    const automations = useAutomations()

    if (!automations) return <div>Loading...</div>
    return <>

        <PageName title={"Automations"}/>

        <TableActionHeader title={"Automations"}
                           linkText={"Add Automation"}
                           onClick={() => setOpenAddModal(true)}
                           description={"When something happens, make something else happen."}/>

        {openAddModal && <CreateAutomation onClose={() => setOpenAddModal(false)}/>}

        {automations.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
                <tr>
                    <TableColumn heading={true}>Name</TableColumn>
                    <TableColumn heading={true}>Trigger</TableColumn>
                    <TableColumn heading={true}>Action</TableColumn>
                    <TableColumn heading={true}>Enabled</TableColumn>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
                {automations.map(a => (<tr key={a.id}>
                    <TableColumn><Link className={"link"} href={`/admin/automations/${a.id}/select-trigger`}>{a.name}</Link></TableColumn>
                    <TableColumn>{a.trigger?.type?.name}</TableColumn>
                    <TableColumn>{a.action?.type?.name}</TableColumn>
                    <TableColumn>{a.enabled ? 'Yes' : 'No'}</TableColumn>
                    </tr>))}
            </tbody>
        </TableWrapper> : <EmptyListState list={automations} message={"No automations exist."}/>}

    </>
}