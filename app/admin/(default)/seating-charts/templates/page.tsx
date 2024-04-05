"use client";

import useSeatingCharts from "../../../../../hooks/seating-charts";
import { SeatingChartTabs } from "../../../../../components/seating-chart-tabs";
import { PageNameNew } from "../../../../../components/page-name-new";
import TableColumn from "../../../../../components/tables/table-column";
import TableLink from "../../../../../components/tables/table-link";
import EmptyListState from "../../../../../components/empty-list-state";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import { useCreateSeatingChartFromTemplateMutation } from "../../../../../store/apiSlice";
import { selectAccount } from "../../../../../store/account-slice";
import { useSelector } from "react-redux";
import { useToastErrorHandler } from "../../../../../hooks/toast-error-handler";
import { ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const seatingCharts = useSeatingCharts(true);
  const account = useSelector(selectAccount);
  const [createSeatingChartFromTemplate] =
    useCreateSeatingChartFromTemplateMutation();

  const createSeatingChartFromTemplateHandler = useToastErrorHandler(
    async (params) => {
      await createSeatingChartFromTemplate(params);
      router.push("/admin/seating-charts");
    },
    "Seating chart cloned.",
  );

  if (!seatingCharts || !account) return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      <SeatingChartTabs activeId={"seating-chart-templates"} />
      <PageNameNew title={"Common Seating Charts"} />

      {seatingCharts.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Use</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {seatingCharts.map((s) => (
              <tr key={s.id}>
                <TableColumn>{s.name}</TableColumn>
                <TableColumn>
                  <button
                    className={"btn btn-sm btn-primary"}
                    onClick={() =>
                      createSeatingChartFromTemplateHandler({
                        accountId: account.id,
                        seatingChartId: s.id,
                      })
                    }
                  >
                    Use
                  </button>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState
          list={seatingCharts}
          message={"No seating chart templates."}
        />
      )}
    </>
  );
}
