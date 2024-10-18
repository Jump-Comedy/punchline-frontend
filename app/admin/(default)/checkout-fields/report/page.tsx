"use client";
import CheckoutFieldsTabs from "@components/checkout-fields-tabs";
import * as React from "react";
import { PageNameNew } from "@components/page-name-new";
import {
  useLazyGetCheckoutFieldReportCsvQuery,
  useLazyGetCheckoutFieldReportQuery,
} from "@store/adsSlice";
import { EventListFilterTypes, Product } from "@models/models";
import Select, { SingleValue } from "react-select";
import "react-data-grid/lib/styles.css";
import DataGrid from "react-data-grid";
import { formatDate } from "@jumpcomedy/utils";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useRef, useState } from "react";
import downloadFile from "@utils/download-file";
import { useErrorHandler } from "@hooks/error-handler";
import { useDocumentTitle } from "usehooks-ts";
import useAdminEvents from "@hooks/admin-events";

export default function Page() {
  useDocumentTitle("Checkout Fields Report");
  const [getCheckoutFieldReport] = useLazyGetCheckoutFieldReportQuery();
  const [getCheckoutFieldReportCsv] = useLazyGetCheckoutFieldReportCsvQuery();
  const [report, setReport] = React.useState<any>();
  const { events: products } = useAdminEvents(
    { filter_type: EventListFilterTypes.SHOW_ALL },
    {
      paginate: false,
    },
  );
  const account = useSelector(selectAccount);
  const [productId, setProductId] = useState<string>();
  const downloadLinkRef = useRef<any>(null);

  const handleGetCheckoutFieldReportCsv = useErrorHandler(
    async (product_id: string) => {
      if (!account) return;
      const blobUrl = await getCheckoutFieldReportCsv({
        product_id,
        account_id: account.id,
      }).unwrap();
      await downloadFile(blobUrl, `jump.csv`, downloadLinkRef);
    },
    { successMessage: "Downloaded file" },
  );

  const getCheckoutFieldReportForProduct = (id: string) => {
    if (!account) return;
    getCheckoutFieldReport({ product_id: id, account_id: account.id }).then(
      (r) => setReport(r.data),
    );
  };

  if (!products) return <div>Loading...</div>;
  return (
    <div>
      <CheckoutFieldsTabs activeId={"report"} />

      <PageNameNew title={"Checkout Fields Report"} />

      <div className={"flex-col"}>
        <div>
          <Select
            placeholder={"Select an event"}
            classNamePrefix="select"
            getOptionLabel={(option) => option.title}
            options={products}
            onChange={(e: SingleValue<Product>) => {
              if (e) {
                getCheckoutFieldReportForProduct(e?.id);
                setProductId(e?.id);
              } else {
                setProductId(undefined);
              }
            }}
          />
        </div>
      </div>
      {productId && report && report?.length !== 0 && (
        <>
          <button
            className={"btn btn-sm btn-secondary mt-4"}
            onClick={() => handleGetCheckoutFieldReportCsv(productId)}
          >
            Download as CSV
          </button>
          <div className={"mt-10"}>
            <DataGrid
              className={"rdg-light"}
              columns={[
                {
                  key: "position",
                  renderCell: (c: any) => {
                    return report.length - c.rowIdx;
                  },
                  name: "#",
                },
                {
                  key: "field_name",
                  name: "Name",
                },
                { key: "field_value", name: "Value" },
                { key: "customer_email", name: "Customer Email" },
                {
                  key: "order_date",
                  name: "Order Date",
                  renderCell: (params) => (
                    <div>
                      {formatDate(
                        (params.row as { order_date: Date }).order_date,
                      )}
                    </div>
                  ),
                },
                { key: "order_display_id", name: "Order ID" },
                { key: "product_title", name: "Event" },
              ]}
              rows={report}
            />
          </div>
        </>
      )}
      {report && report.length === 0 && <div>No data</div>}
      <a ref={downloadLinkRef}></a>
    </div>
  );
}
