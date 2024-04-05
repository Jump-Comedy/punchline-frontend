"use client";
import useSeatingCharts from "../../../../hooks/seating-charts";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableColumn from "../../../../components/tables/table-column";
import { formatDate } from "../../../../utils/date";
import EmptyListState from "../../../../components/empty-list-state";
import { useState } from "react";
import CreateSeatingChart from "../../../../components/create-seating-chart";
import TableLink from "../../../../components/tables/table-link";
import { PageNameNew } from "../../../../components/page-name-new";
import { SeatingChartTabs } from "../../../../components/seating-chart-tabs";

export default function Page() {
  const seatingCharts = useSeatingCharts();
  const [openAddModal, setOpenAddModal] = useState(false);
  if (!seatingCharts) return <div>Loading...</div>;
  return (
    <>
      <SeatingChartTabs activeId={"seating-charts"} />
      <PageNameNew title={"Seating Charts"}>
        <button
          onClick={() => setOpenAddModal(true)}
          className={"btn btn-primary btn-sm sm:btn-md"}
        >
          Create Seating Chart
        </button>
      </PageNameNew>

      {seatingCharts.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Created</TableColumn>
            <TableColumn heading={true}>Updated</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {seatingCharts.map((s) => (
              <tr key={s.id}>
                <TableColumn>
                  <TableLink href={`/admin/seating-charts/${s.id}`}>
                    {s.name}
                  </TableLink>
                </TableColumn>
                <TableColumn>{formatDate(s.created_at)}</TableColumn>
                <TableColumn>{formatDate(s.updated_at)}</TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState
          list={seatingCharts}
          message={"No seating charts found."}
        />
      )}

      {openAddModal && (
        <CreateSeatingChart onClose={() => setOpenAddModal(false)} />
      )}
    </>
  );
}
