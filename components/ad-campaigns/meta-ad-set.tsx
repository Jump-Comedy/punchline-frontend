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
  const [editing, setEditing] = useState(false)
  if (!meta_ad_set) return <div>Loading...</div>;
  return (
    <>
      <div className="flex gap-4 bg-gray-100 rounded-xl p-4 w-fit">
        <div className={"grid grid-cols-4 gap-4"}>
          <LabelAndValue label={"ID"}>{meta_ad_set.id}</LabelAndValue>
          <LabelAndValue label={"Name"}>{meta_ad_set.name}</LabelAndValue>
          <LabelAndValue label={"Billing Event"}>
            {meta_ad_set.billing_event}
          </LabelAndValue>
          {hasDailyBudget(meta_ad_set) && <LabelAndValue label={"Daily Budget"}>
            {meta_ad_set.daily_budget}
          </LabelAndValue>}
          {hasLifetimeBudget(meta_ad_set) && <LabelAndValue label={"Lifetime Budget"}>
            {meta_ad_set.lifetime_budget}
          </LabelAndValue>}

          <LabelAndValue label={"Status"}>{meta_ad_set.status}</LabelAndValue>
          {hasCities(meta_ad_set) && <LabelAndValue label={"Cities"}>
            {meta_ad_set.targeting.geo_locations?.cities?.map(
              (c: any) => `${c.name}, ${c.country}`,
            )}
          </LabelAndValue>}
          {hasInterests(meta_ad_set) && <LabelAndValue label={"Interests"}>
            {meta_ad_set.targeting.interests?.map(
                (c: any) => `${c.name}`,
            )}
          </LabelAndValue>}
          {hasCountries(meta_ad_set) && <LabelAndValue label={"Countries"}>
            {meta_ad_set.targeting.geo_locations?.countries?.map(
                (c: any) => `${c}`,
            )}
          </LabelAndValue>}
          <LabelAndValue label={"Platforms"}>
            {meta_ad_set.targeting.publisher_platforms.join(", ")}
          </LabelAndValue>

          <LabelAndValue label={"Start Time"}>
            {dayjs(fromUtcString(meta_ad_set.start_time)).format("MMM DD, YYYY h:mm A")}
          </LabelAndValue>

          {hasEndTime(meta_ad_set) && <LabelAndValue label={"End Time"}>
            {dayjs(fromUtcString(meta_ad_set.end_time)).format("MMM DD, YYYY h:mm A")}
          </LabelAndValue>}
        </div>
        <div>
          <button onClick={() => setEditing(true)} className={"btn-primary"}>Edit</button>
        </div>
      </div>

      {editing && <dialog className={`modal ${editing ? 'modal-open' : ''}`}>
        <div className="modal-box">
          <h3 className="font-bold text-lg">Hello!</h3>
          <div className="py-4">
              <Formik initialValues={ {
                interests: meta_ad_set.targeting.interests,
                cities:  meta_ad_set.targeting.geo_locations?.cities,
              } } onSubmit={(values: Inputs) => undefined}>{props => <Form>
                  <SelectMetaCities
                      value={props.values.cities}
                                    adPlatformAccountId={adPlatformAccountId} onChange={(val: MetaCity[]) => {
                                      props.setFieldValue("cities", val)
                  }}/>

                <SelectMetaInterests
                    value={props.values.interests}
                    adPlatformAccountId={adPlatformAccountId} onChange={(val: MetaInterest[]) => {
                  props.setFieldValue("interests", val)
                }}/>

                <SelectMetaBudget props={props} />


              </Form>}</Formik>

          </div>
          <div className="modal-action">
            <div>
              {/* if there is a button in form, it will close the modal */}
              <button className="btn" onClick={() => setEditing(false)}>Close</button>
            </div>
          </div>
        </div>
      </dialog>
      }


    </>
  );
}
