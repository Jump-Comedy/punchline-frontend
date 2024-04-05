import {
  Bar,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart as RechartsBarChart,
} from "recharts";
import React from "react";

export default function BarChart({
  data,
  title,
}: {
  data: any;
  title: string;
}) {
  return (
    <div className={"flex flex-col"}>
      <div className={"text-2xl font-bold mb-4"}>{title}</div>

      <div className={"w-full h-64"}>
        <ResponsiveContainer>
          <RechartsBarChart
            title={"my title"}
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 9" />
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#8884d8" />
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
