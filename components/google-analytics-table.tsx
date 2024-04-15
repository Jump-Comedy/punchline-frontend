export function GoogleAnalyticsTable({ data }: any) {
  return (
    <>
      <div className="overflow-x-auto">
        <table className="table table-compact w-full">
          <thead>
            <tr>
              {data.dimensionHeaders.map((dh: any, idx: number) => (
                <th key={idx}>{dh.name}</th>
              ))}
              {data.metricHeaders.map((dh: any, idx: number) => (
                <th key={idx}>{dh.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row: any, idx: number) => (
              <tr key={idx}>
                {row.dimensionValues.map((dv: any, idx: number) => (
                  <td key={idx}>{dv.value}</td>
                ))}
                {row.metricValues.map((mv: any, idx: number) => (
                  <td key={idx}>{mv.value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
