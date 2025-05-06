import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function CartReset() {
  const reset_cart = useSearchParams().get("reset_cart");
  const [reset, setReset] = useState(false);

  useEffect(() => {
    if (reset_cart && !reset) {
      setReset(true);
      localStorage.removeItem("cartId");
      window.history.replaceState(null, "", window.location.pathname);
      window.location.reload();
    }
  }, [reset_cart, reset]);

  return <></>;
}
