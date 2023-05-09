import {AnalyticsCode} from "../models/models";

export default function AnalyticsCodeSnippet({entity}: {entity: AnalyticsCode}) {
    return <>{entity.analyticsCode ? <div dangerouslySetInnerHTML={{ __html: entity.analyticsCode }} /> : ''}</>
}