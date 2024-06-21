import { useEffect, useState } from "react";
import { WheelData } from "react-custom-roulette/dist/components/Wheel/types";
import dynamic from "next/dynamic";
import { Prize } from "@models/models";
import { getSpinResultIndex } from "@utils/spin-wheel-prize-picker";
import spinWheelColors, { SpinWheelColors } from "@utils/spin-wheel-colors";

const losingOptions = [
  { option: "", style: { backgroundColor: "#abcdee" } },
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

function getRandomUniqueIntegers(
  total_count: number,
  pick_count: number,
): number[] {
  if (pick_count > total_count) {
    throw new Error("pick_count cannot be greater than total_count");
  }

  const uniqueNumbers = new Set<number>();

  while (uniqueNumbers.size < pick_count) {
    const randomNum = Math.floor(Math.random() * (total_count + 1));
    uniqueNumbers.add(randomNum);
  }

  return Array.from(uniqueNumbers);
}

function generateData(
  sectionCount: number,
  prizes: Prize[],
  base_color?: SpinWheelColors,
) {
  let lo;
  if (!base_color) {
    lo = structuredClone(losingOptions);
  } else {
    console.log("I ", base_color);
    console.log("SPIN WH", spinWheelColors);
    lo = spinWheelColors[base_color].map((color) => ({
      option: "",
      style: { backgroundColor: color },
    }));
  }
  let data = [];
  for (let i = 0; i < sectionCount; i++) {
    data.push({
      ...lo.shift(),
    });
  }
  const winning_indexes = getRandomUniqueIntegers(sectionCount, prizes.length);
  let prize_label_index = 0;
  for (let i = 0; i < winning_indexes.length; i++) {
    data[i].option = prizes[prize_label_index].name;
    prize_label_index++;
  }

  return data;
}

const Wheel = dynamic(() =>
  import("react-custom-roulette").then((mod) => mod.Wheel),
);

export default function SpinWheel({
  sectionCount,
  winning_prize_id,
  onGameComplete,
  config,
  prizes,
}: {
  winning_prize_id?: number;
  config: Record<string, any>;
  sectionCount: number;
  onGameComplete: () => void;
  prizes: Prize[];
}) {
  const [mustSpin, setMustSpin] = useState(false);
  const [data, setData] = useState<WheelData[]>([]);
  const [spinResultIndex, setSpinResultIndex] = useState<number>();

  useEffect(() => {
    const data = generateData(
      sectionCount,
      prizes,
      config.fields?.base_color?.value,
    );
    setData(data);
    setSpinResultIndex(getSpinResultIndex(data, winning_prize_id, prizes));
  }, [sectionCount]);

  if (!data || data.length === 0 || !spinResultIndex)
    return <div>Loading...</div>;
  return (
    <div className={"flex flex-col gap-8 items-center"}>
      <Wheel
        mustStartSpinning={mustSpin}
        prizeNumber={spinResultIndex}
        data={data}
        onStopSpinning={() => {
          onGameComplete();
          setMustSpin(false);
        }}
      />
      <div>
        {!mustSpin && (
          <button
            className={`btn btn-primary`}
            onClick={() => setMustSpin(true)}
          >
            Spin
          </button>
        )}
      </div>
    </div>
  );
}
