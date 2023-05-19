import {AnalyticsCode} from "../models/models";
import Script from 'next/script';

export default function AnalyticsCodeSnippet({entity}: {entity: AnalyticsCode}) {
    return <>{entity.analyticsCode ? <Script id={`${Math.random()}`} dangerouslySetInnerHTML={{ __html: entity.analyticsCode }} /> : ''}</>
}