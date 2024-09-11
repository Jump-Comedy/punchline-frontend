import { get } from "@utils/fetch";
import { PageName } from "@components/page-name";
import { Participant } from "@models/models";
import { ParticipantSocial } from "@components/participant-social";
import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
const PARTICIPANT_DEFAULT_PICTURE =
  "https://static.wikia.nocookie.net/simpsons/images/1/10/McBain_-_Let%27s_Get_Silly.jpg";
export default async function Page() {
  const participants = await getData();

  return (
    <div>
      <PageName title={"Comedians"} />
      <p className={"mb-6"}>
        To book a comic for private events, parties or other special occasions,
        email info@mycomedytickets.com.
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-full place-items-stretch">
        {participants
          .filter((p) => !p.name.toLowerCase().includes("zarar"))
          .filter((p) => !!p.picture)
          .map((p) => (
            <div
              key={p.id}
              className="grid grid-cols-1 sm:grid-cols-2 items-start"
            >
              <div className={"relative h-80 place-self-auto"}>
                <Link href={`/p/${p.slug}`}>
                  <Image
                    className="grayscale object-cover h-80 w-full rounded-lg h-fit md:h-auto md:w-48"
                    src={p.picture}
                    fill={true}
                    style={{ objectFit: "cover" }}
                    alt={p.name}
                  />
                </Link>
              </div>
              <div className="grid grid-cols-1 p-4 self-auto max-h-80 overflow-hidden text-ellipsis">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
                  {p.name}
                </h5>
                <div className={"self-baseline"}>
                  <ParticipantSocial participant={p} />
                </div>
                <p className="mb-3 font-normal text-sm text-gray-700">
                  {p.profile}...
                </p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

async function getData(): Promise<Participant[]> {
  const participants = await get("/store/participants");
  return participants.filter(
    (p: { picture: string }) => p.picture !== PARTICIPANT_DEFAULT_PICTURE,
  );
}

export const metadata: Metadata = {
  title: "Book a Comic | Jump Comedy",
  description:
    "Comics with shows on JumpComedy.com - to book comics, email info@mycomedytickets.com",
};
