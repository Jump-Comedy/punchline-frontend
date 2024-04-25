"use client";
import CheckoutFieldsTabs from "@components/checkout-fields-tabs";
import * as React from "react";
import { PageNameNew } from "@components/page-name-new";
import { useLazyGetCheckoutFieldReportQuery } from "@store/adsSlice";
import useProductsToManage from "@hooks/products-to-manage";
import { EventListFilterTypes, Product } from "@models/models";
import Select, { SingleValue } from "react-select";
import "react-data-grid/lib/styles.css";
import DataGrid from "react-data-grid";
import { formatDate } from "@utils/date";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";

export default function Page() {
  const [getCheckoutFieldReport] = useLazyGetCheckoutFieldReportQuery();
  const [report, setReport] = React.useState<any>();
  const products = useProductsToManage(EventListFilterTypes.SHOW_ALL);
  const account = useSelector(selectAccount);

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
              }
            }}
          />
        </div>
      </div>
      {report && report.length && (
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
      )}
      {report && report.length === 0 && <div>No data</div>}
    </div>
  );
}
