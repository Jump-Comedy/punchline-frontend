import { useEffect, useState } from "react";
import { WheelData } from "react-custom-roulette/dist/components/Wheel/types";
import Button from "./forms/button";
import dynamic from "next/dynamic";

const WINNER_OPTION = "WINNER!";
const losingOptions = [
  { option: WINNER_OPTION, style: { backgroundColor: "red" } },
  { option: "", style: { backgroundColor: "#abcdef" } },
  { option: "", style: { backgroundColor: "#ace5ee" } },
  { option: "", style: { backgroundColor: "#b0e0e6" } },
  { option: "", style: { backgroundColor: "#a1caf1" } },
  { option: "", style: { backgroundColor: "#a4dded" } },
  { option: "", style: { backgroundColor: "#add8e6" } },
  { option: "", style: { backgroundColor: "#b0c4de" } },
  { option: "", style: { backgroundColor: "#87cefa" } },
  { option: "", style: { backgroundColor: "#93ccea" } },
  { option: "", style: { backgroundColor: "#9bc4e2" } },
  { option: "", style: { backgroundColor: "#aec6cf" } },
  { option: "", style: { backgroundColor: "#89cff0" } },
  { option: "", style: { backgroundColor: "#8ab9f1" } },
  { option: "", style: { backgroundColor: "#77b5fe" } },
  { option: "", style: { backgroundColor: "#87ceeb" } },
  { option: "", style: { backgroundColor: "#99badd" } },
  { option: "", style: { backgroundColor: "#73c2fb" } },
  { option: "", style: { backgroundColor: "#80daeb" } },
  { option: "", style: { backgroundColor: "#7cb9e8" } },
  { option: "", style: { backgroundColor: "#8cbed6" } },
  { option: "", style: { backgroundColor: "#92a1cf" } },
  { option: "", style: { backgroundColor: "#6ca0dc" } },
  { option: "", style: { backgroundColor: "#71a6d2" } },
  { option: "", style: { backgroundColor: "#779ecb" } },
  { option: "", style: { backgroundColor: "#5b92e5" } },
  { option: "", style: { backgroundColor: "#6699cc" } },
];

function getRandomInteger(minInclusive: number, maxExclusive: number) {
  return (
    Math.floor(Math.random() * (maxExclusive - minInclusive)) + minInclusive
  );
}

function generateData(sectionCount: number, winning_label: string) {
  const lo = structuredClone(losingOptions);
  if (winning_label && lo.length !== 0) {
    lo[0].option = winning_label;
  }
  let data = [];
  for (let i = 0; i < sectionCount; i++) {
    data.push({
      ...lo.shift(),
    });
  }
  return data;
}

const Wheel = dynamic(() =>
  import("react-custom-roulette").then((mod) => mod.Wheel),
);

export default function SpinWheel({
  sectionCount,
  win,
  onGameComplete,
  config,
}: {
  win: boolean;
  config: Record<string, any>;
  sectionCount: number;
  onGameComplete: (won: boolean) => void;
}) {
  const [mustSpin, setMustSpin] = useState(false);
  const [data, setData] = useState<WheelData[]>([]);

  useEffect(() => {
    const data = generateData(
      sectionCount,
      config.fields?.winning_slice_label?.value,
    );
    setData(data);
  }, [sectionCount]);

  if (!data || data.length === 0) return <div>Loading...</div>;
  return (
    <div className={"flex flex-col gap-8 items-center"}>
      <Wheel
        mustStartSpinning={mustSpin}
        prizeNumber={win ? 0 : getRandomInteger(1, data.length)}
        data={data}
        onStopSpinning={() => {
          onGameComplete(win);
          setMustSpin(false);
        }}
      />
      <div>
        <Button onClick={() => setMustSpin(true)}>
          <div className={"w-40"}>Spin</div>
        </Button>
      </div>
    </div>
  );
}
