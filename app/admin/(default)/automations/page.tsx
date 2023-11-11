"use client"
import {PageName} from "../../../../components/page-name";
import TableActionHeader from "../../../../components/tables/table-action-header";
import CreateSeatingChart from "../../../../components/create-seating-chart";
import CreateAutomation from "../../../../components/create-automation";
import {useState} from "react";

export default function Page() {
    const [openAddModal, setOpenAddModal] = useState(false)
    return <>

        <PageName title={"Automations"}/>

        <TableActionHeader title={"Automations"}
                           linkText={"Add Automation"}
                           onClick={() => setOpenAddModal(true)}
                           description={"When something happens, make something else happen."}/>

        {openAddModal && <CreateAutomation onClose={() => setOpenAddModal(false)}/>}

    </>
}