import { BatchJob } from "@medusajs/medusa";

export function isCompleted(batchJob: BatchJob): boolean {
  return batchJob.status === "completed";
}

export function isError(batchJob: BatchJob): boolean {
  return (
    batchJob.status === "failed" &&
    batchJob.result &&
    (batchJob.result as any).errors &&
    (batchJob.result as any).errors.length
  );
}

export function getErrorMessage(batchJob: BatchJob): string {
  if (isError(batchJob)) {
    return (batchJob.result as any).errors[0];
  } else {
    return "";
  }
}

export function formatAsPercentage(n: number): string {
  return Number(n).toLocaleString(undefined, {
    style: "percent",
    minimumFractionDigits: 0,
  });
}
