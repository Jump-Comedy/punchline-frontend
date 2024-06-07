import { amplifyGet } from "@utils/fetch";
import PlayContest from "@components/play-contest";

export default async function Page({ params }: any) {
  const contest = await getData(params.contestId);

  return (
    <div className={"sm:px-40"}>
      <PlayContest contest={contest} />
    </div>
  );
}

async function getData(contestId: string) {
  return (await amplifyGet(`/store/contests/${contestId}`)).data;
}
