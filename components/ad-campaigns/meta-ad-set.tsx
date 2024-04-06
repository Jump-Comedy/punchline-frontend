import LabelAndValue from "@components/label-and-value";
import React, {useState} from "react";
import useMetaAdSet from "@hooks/meta-ad-set";
import {Form, Formik} from "formik";
import SelectMetaCities from "@components/forms/select-meta-cities";
import {MetaCity, MetaInterest} from "@models/ad-campaigns";
import SelectMetaInterests from "@components/forms/select-meta-interests";
import SelectMetaBudget from "@components/forms/select-meta-budget";
import dayjs from "dayjs";
import {fromUtcString} from "@store/meta-create-ad-set-slice";

type Inputs = {
  cities: MetaCity[]
  interests: MetaInterest[]
}

function hasCities(metaAdSet: any) {
  return metaAdSet.targeting.geo_locations?.cities?.length > 0
}

function hasInterests(metaAdSet: any) {
  return metaAdSet.targeting.interests?.length > 0
}

function hasCountries(metaAdSet: any) {
  return metaAdSet.targeting.geo_locations?.countries?.length > 0
}

function hasLifetimeBudget(metaAdSet: any) {
  return metaAdSet.lifetime_budget !== "0"
}

function hasDailyBudget(metaAdSet: any) {
  return metaAdSet.daily_budget !== "0"
}

function hasEndTime(metaAdSet: any) {
  return !!metaAdSet.end_time
}


export default function MetaAdSet({
  metaAdSetId,
  adPlatformAccountId,
}: {
  metaAdSetId: string;
  adPlatformAccountId: string;
}) {
  const { meta_ad_set } = useMetaAdSet(adPlatformAccountId, metaAdSetId);
  if (!meta_ad_set) return <div>Loading...</div>;
  return (
      <div className="overflow-x-auto">
        <table className="table table-lg">
          <tbody>
            <tr>
              <th>Name</th>
              <td>{meta_ad_set.name}</td>
            </tr>
            <tr>
              <th>Status</th>
              <td>{meta_ad_set.status}</td>
            </tr>
          <tr>
            <th>Start/End Times</th>
            <td>
              {dayjs(fromUtcString(meta_ad_set.start_time)).format("MMM DD, YYYY h:mm A")}

              {hasEndTime(meta_ad_set) && <>
                - {dayjs(fromUtcString(meta_ad_set.end_time)).format("MMM DD, YYYY h:mm A")}
              </>}

            </td>
          </tr>
            <tr>
              <th>ID</th>
              <td>{meta_ad_set.id}</td>
            </tr>
          <tr>
              <th>Billing Event</th>
              <td>{meta_ad_set.billing_event}</td>
            </tr>
          {hasDailyBudget(meta_ad_set) && <tr>
              <th>Daily Budget</th>
              <td>{meta_ad_set.daily_budget}</td>
            </tr>}
          {hasLifetimeBudget(meta_ad_set) && <tr>
            <th>Lifetime Budget</th>
            <td>{meta_ad_set.lifetime_budget}</td>
          </tr>}
          {hasInterests(meta_ad_set) && <tr>
            <th>Interests</th>
            <td>{meta_ad_set.targeting.interests?.map(
                (c: any) => `${c.name}`,
            )}</td>
          </tr>}
          {hasCities(meta_ad_set) && <tr>
            <th>Cities</th>
            <td>
              {meta_ad_set.targeting.geo_locations?.cities?.map(
                  (c: any) => `${c.name}, ${c.country}`,
              )}
            </td>
          </tr>}
          {hasCountries(meta_ad_set) && <tr>
            <th>Cities</th>
            <td>
              {meta_ad_set.targeting.geo_locations?.countries?.map(
                  (c: any) => `${c}`,
              )}
            </td>
          </tr>}
          <tr>
            <th>Platforms</th>
            <td>
              {meta_ad_set.targeting.publisher_platforms.join(", ")}
            </td>
          </tr>
          </tbody>
        </table>
      </div>
  )
}
