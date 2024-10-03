import { MeiliSearch } from "meilisearch";
import React, { useEffect, useState } from "react";
import { AudienceSegmentType } from "@models/models";
import { useGetAudienceSizeMutation } from "@store/adsSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useAdminUser } from "@hooks/admin-user";
import { useCreateCustomAudienceMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import AsyncSelect from "react-select/async";

export type AudienceSelectorSelectedItem = {
  id: string;
  indexUid: string;
  type: string;
  description: string;
};
function showIndexDescription(indexUid: string) {
  if (indexUid === "products-audience-builder") return "Event";
  else if (indexUid === "participants-audience-builder") return "Comic";
  else if (indexUid === "venues-audience-builder") return "Venue";
  else if (indexUid === "locations-audience-builder") return "City";
  else if (indexUid === "contests-audience-builder") return "Contest";
}

function getAudienceSegmentType(indexUid: string): AudienceSegmentType {
  if (indexUid === "products-audience-builder")
    return AudienceSegmentType.PRODUCT;
  else if (indexUid === "participants-audience-builder")
    return AudienceSegmentType.PARTICIPANT;
  else if (indexUid === "venues-audience-builder")
    return AudienceSegmentType.VENUE;
  else if (indexUid === "locations-audience-builder")
    return AudienceSegmentType.LOCATION;
  else if (indexUid === "contests-audience-builder")
    return AudienceSegmentType.CONTEST;
  throw new Error("could not find type for " + indexUid);
}

function showAdditionalContext(hit: any, indexUid: string) {
  if (indexUid === "products-audience-builder") return " - " + hit.location;
  return "";
}
type AudienceBuilderProps = {
  onCreate: (meta_audience_id: string) => void;
  onCancel: () => void;
  adPlatformAccountId: string;
};
const client = new MeiliSearch({
  host: process.env.NEXT_PUBLIC_MEILISEARCH_HOST as string,
  apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY as string,
});

const default_indexes = [
  "products-audience-builder",
  "venues-audience-builder",
  "participants-audience-builder",
  "locations-audience-builder",
  "contests-audience-builder",
];

export default function AudienceBuilder({
  onCreate,
  onCancel,
  adPlatformAccountId,
}: AudienceBuilderProps) {
  const [selected, setSelected] = useState<AudienceSelectorSelectedItem[]>([]);
  const [audienceSize, setAudienceSize] = useState(0);
  const [name, setName] = useState("");
  const [getAudienceSize] = useGetAudienceSizeMutation();
  const [indexes, setIndexes] = useState(default_indexes);

  const account = useSelector(selectAccount);
  const user = useAdminUser();
  const [createCustomAudience] = useCreateCustomAudienceMutation();

  const SearchOption = ({ name, label }: { name: string; label: string }) => (
    <div className={"flex flex-row gap-x-2 items-center"}>
      <input
        defaultChecked={true}
        name={"indexes"}
        checked={indexes.includes(name)}
        className={"checkbox"}
        type={"checkbox"}
        value={name}
        onChange={(e) => {
          const { checked, value } = e.target;
          const updatedIndexes = checked
            ? [...indexes, value]
            : indexes.filter((item) => item !== value);

          setIndexes(updatedIndexes);
        }}
      />
      <div>{label}</div>
    </div>
  );
  const createAudience = useErrorHandler(
    async () => {
      if (!account || !user) return;
      const payload = {
        audience_name: name,
        audience_segments: selected,
        ad_platform_account_id: adPlatformAccountId,
        account_id: account.id,
      };
      const result = await createCustomAudience(payload).unwrap();
      onCreate(result.data.meta_audience_id);
    },
    { successMessage: "Audience created" },
  );

  useEffect(() => {
    if (selected.length === 0) {
      setAudienceSize(0);
      return;
    }
    async function load() {
      const payload = selected.map((s) => ({
        id: s.id,
        type: getAudienceSegmentType(s.indexUid),
      }));
      setAudienceSize(await getAudienceSize(payload).unwrap());
    }
    load();
  }, [selected, getAudienceSize]);
  if (!account) return <div>Loading...</div>;

  return (
    <div className={"flex flex-col gap-y-4 place-content-between"}>
      <div className={"label-text"}>Give this audience a name</div>
      <input
        className={"w-full input input-bordered"}
        type={"text"}
        onChange={(e) => setName(e.target.value)}
        placeholder={"Name for this audience so you can recognize it"}
      />
      <div className={"label-text"}>
        Search for events, comics and venues. Customers who match them will be
        used to create look-alike audiences which you can target through ads.
      </div>

      <AsyncSelect
        getOptionLabel={(item) =>
          `${item.description} (${showIndexDescription(item.indexUid)}) ${showAdditionalContext(item, item.indexUid)}`
        }
        isMulti={true}
        placeholder={"Search for events, comics, venues"}
        onChange={(values: any) => {
          setSelected(values);
        }}
        loadOptions={(v, cb) => {
          if (v && v.length >= 3) {
            client
              .multiSearch({
                queries: indexes.map((index) => ({
                  q: v,
                  indexUid: index,
                })),
              })
              .then((result) => {
                const items = result.results.flatMap(({ hits, indexUid }) =>
                  hits.map((hit) => ({
                    ...hit,
                    type: getAudienceSegmentType(indexUid),
                    indexUid,
                  })),
                );
                cb(items);
              });
          }
        }}
        getOptionValue={(item: any) => item.description}
      />
      <div className={"flex gap-x-4"}>
        <SearchOption
          name={"products-audience-builder"}
          label={"Search Events"}
        />
        <SearchOption
          name={"venues-audience-builder"}
          label={"Search Venues"}
        />
        <SearchOption
          name={"participants-audience-builder"}
          label={"Search Comics"}
        />
        <SearchOption name={"locations-audience-builder"} label={"Cities"} />
        <SearchOption
          name={"contests-audience-builder"}
          label={"Search Contests"}
        />
      </div>
      <div className={"mt-6 gap-2"}>
        {audienceSize !== 0 && <div>Audience size is {audienceSize}</div>}
        <div className={"flex justify-center border p-4 m-4 gap-x-2"}>
          <button className={"btn"} type={"button"} onClick={() => onCancel()}>
            Cancel
          </button>
          <button
            type={"button"}
            className={"btn btn-primary"}
            onClick={createAudience}
          >
            Create Audience
          </button>
        </div>
      </div>
    </div>
  );
}
