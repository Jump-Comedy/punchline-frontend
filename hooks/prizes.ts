import { useEffect, useState } from "react";
import { Prize } from "@models/models";
import { useLazyGetPrizesQuery } from "@store/adsSlice";

export default function usePrizes(contest_id: string) {
  const [getPrizes] = useLazyGetPrizesQuery();
  const [prizes, setPrizes] = useState<Prize[]>();
  const [render, setRender] = useState(0);
  useEffect(() => {
    getPrizes(contest_id).then((r) => setPrizes(r.data));
  }, [render, contest_id]);

  return { prizes, refetch: () => setRender((r) => r + 1) };
}
