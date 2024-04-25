"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { BatchJob } from "@medusajs/medusa";
import { FaCircleNotch } from "react-icons/fa";
import {
  formatAsPercentage,
  getErrorMessage,
  isError,
} from "../../../../../../../utils/batch-job";
import { useMedusa } from "../../../../../../../hooks/medusa";
import { PageName } from "../../../../../../../components/page-name";
import { Message } from "../../../../../../../components/message";
import { useLazyGetBatchJobLogsQuery } from "../../../../../../../store/apiSlice";
import { BatchJobLog } from "../../../../../../../models/models";
import { formatDate } from "../../../../../../../utils/date";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useProduct from "@hooks/product";

function getPercentageComplete(batchJob: BatchJob): string | React.ReactNode {
  if (batchJob.result) {
    return formatAsPercentage(batchJob.result.progress as number);
  } else {
    return <FaCircleNotch className={"fa-spin h-8 w-8"} />;
  }
}

export default function Page({ params }: any) {
  const [batchJob, setBatchJob] = useState<BatchJob>();
  const [getBatchJobLogs] = useLazyGetBatchJobLogsQuery();
  const [batchJobLogs, setBatchJobLogs] = useState<BatchJobLog[]>([]);
  const { medusa } = useMedusa();
  const [refresh, setRefresh] = useState(0);
  const product = useProduct(params.productId);
  useEffect(() => {
    setTimeout(() => setRefresh((r) => r + 1), 5000);
  }, [refresh]);

  useEffect(() => {
    const load = async () => {
      const batchJob = (
        await medusa.admin.batchJobs.retrieve(params.batchJobId)
      ).batch_job;
      setBatchJob(batchJob);
      if (batchJob) {
        setBatchJobLogs(await getBatchJobLogs(batchJob.id as string).unwrap());
      }
    };
    load();
  }, [refresh, getBatchJobLogs, medusa.admin.batchJobs, params.batchJobId]);

  if (!batchJob || !product) return <div>Loading...</div>;
  return (
    <div>
      <PageName
        title={`Mass Refund Status For for ${batchJob.context.productTitle}`}
      />
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Mass Refund for ${product.title}`} />
      </BreadcrumbsWrapper>
      <p className={"mb-4"}>
        This page refreshes automatically and shows the latest status of the
        mass refund.
      </p>
      {isError(batchJob) && (
        <Message
          title={"Error Processing Mass Refund"}
          message={getErrorMessage(batchJob)}
          type={"warning"}
        />
      )}
      {!isError(batchJob) && (
        <div className="stats shadow">
          <div className="stat place-items-center">
            <div className="stat-title">Total Records</div>
            <div className="stat-value">
              {batchJob.result ? (
                batchJob.result.count
              ) : (
                <FaCircleNotch className={"fa-spin h-8 w-8"} />
              )}
            </div>
          </div>
          <div className="stat place-items-center">
            <div className="stat-title">Records Processed</div>
            <div className="stat-value">
              {batchJob.result ? (
                batchJob.result.advancement_count
              ) : (
                <FaCircleNotch className={"fa-spin h-8 w-8"} />
              )}
            </div>
          </div>
          <div className="stat place-items-center">
            <div className="stat-title">Percentage Complete</div>
            <div className="stat-value">{getPercentageComplete(batchJob)}</div>
          </div>
        </div>
      )}
      <pre className={"mt-4"}>
        {batchJobLogs.map((l) => (
          <React.Fragment key={l.created_at.toString()}>
            {formatDate(l.created_at)}: {l.text}
            <br />
          </React.Fragment>
        ))}
      </pre>
    </div>
  );
}
