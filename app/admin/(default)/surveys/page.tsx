"use client";
import { PageNameNew } from "../../../../components/page-name-new";
import useSurveys from "../../../../hooks/surveys";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableColumn from "../../../../components/tables/table-column";
import Link from "next/link";
import EmptyListState from "../../../../components/empty-list-state";
import { useRef } from "react";
import { useToastErrorHandler } from "../../../../hooks/toast-error-handler";
import { useLazyDownloadSurveyResultsQuery } from "../../../../store/apiSlice";
import { ToastContainer } from "react-toastify";
import * as React from "react";
import downloadFile from "../../../../utils/download-file";

export default function Page() {
  const surveys = useSurveys();
  const [downloadSurveyResults] = useLazyDownloadSurveyResultsQuery();

  const downloadLinkRef = useRef<any>(null);

  const downloadCsv = useToastErrorHandler(async (id: string) => {
    const blobUrl = await downloadSurveyResults(id).unwrap();
    await downloadFile(blobUrl, `survey-results.csv`, downloadLinkRef);
  }, "CSV downloaded");

  if (!surveys) return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      <PageNameNew title={"Surveys"} />
      {surveys.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Title</TableColumn>
            <TableColumn heading={true}>Link</TableColumn>
            <TableColumn heading={true}>Results</TableColumn>
            <TableColumn heading={true}>Download</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {surveys.map((s) => (
              <tr key={s.id}>
                <TableColumn>{s.title}</TableColumn>
                <TableColumn>
                  <Link
                    className={"link"}
                    target={"_blank"}
                    href={`https://www.jumpcomedy.com/surveys/${s.id}`}
                  >
                    Link
                  </Link>
                </TableColumn>
                <TableColumn>
                  <Link
                    className={"link"}
                    href={`/admin/surveys/${s.id}/results`}
                  >
                    View Results
                  </Link>
                </TableColumn>
                <TableColumn>
                  <button className={"link"} onClick={() => downloadCsv(s.id)}>
                    Download
                  </button>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={surveys} message={"No surveys exist"} />
      )}
      <a ref={downloadLinkRef}></a>
    </>
  );
}
