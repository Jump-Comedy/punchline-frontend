
export function GoogleAnalyticsTable({data}: any) {
    return <>
        <div className="overflow-x-auto">
            <table className="table table-compact w-full">
            <thead>
                {data.dimensionHeaders.map((dh: any) => <th>{dh.name}</th>)}
                {data.metricHeaders.map((dh: any) => <th>{dh.name}</th>)}
            </thead>
            <tbody>
            {data.rows.map( (row: any) => (
               <tr>
                   {row.dimensionValues.map((dv: any) => <td>{dv.value}</td>)}
                   {row.metricValues.map((mv: any) => <td>{mv.value}</td>)}
               </tr>
            ))}
            </tbody>
        </table>
        </div>
    </>
}