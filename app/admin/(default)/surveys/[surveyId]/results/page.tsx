"use client";
import {
  useGetSurveyQuery,
  useGetSurveyResultsQuery,
} from "../../../../../../store/apiSlice";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../components/tables/table-column";
import EmptyListState from "../../../../../../components/empty-list-state";
import { PageNameNew } from "../../../../../../components/page-name-new";
import Link from "next/link";
import * as React from "react";
import { formatDate } from "../../../../../../utils/date";

export default function Page({ params }: any) {
  const { data: results } = useGetSurveyResultsQuery(params.surveyId);
  const { data: survey } = useGetSurveyQuery(params.surveyId);

  if (!results || !survey) return <div>Loading...</div>;

  return (
    <>
      <div className="text-sm breadcrumbs mb-2">
        <ul>
          <li>
            <Link href={"/admin/surveys"}>Surveys</Link>
          </li>
          <li>View Results</li>
        </ul>
      </div>
      <PageNameNew title={`Results: ${survey.title}`} />
      {results.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Created</TableColumn>
            {results[0].responses.map((r, j) => (
              <TableColumn key={j} heading={true}>
                {r.question.text}
              </TableColumn>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {results.map((s, i) => (
              <tr key={i}>
                <TableColumn>{formatDate(s.respondedAt)}</TableColumn>
                {s.responses.map((r, j) => (
                  <TableColumn key={j}>{r.answer.text}</TableColumn>
                ))}
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={results} message={"No responses exist."} />
      )}
    </>
  );
}
