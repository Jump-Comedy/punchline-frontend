export default function BasicStat({headline, metric, detail}: {
    headline: string,
    metric: number,
    detail: string
}) {

    return <div className="stats shadow">
        <div className="stat">
            <div className="stat-title">{headline}</div>
            <div className="stat-value">{metric}</div>
            <div className="stat-desc">{detail}</div>
        </div>
    </div>

}