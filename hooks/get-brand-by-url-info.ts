import { useEffect, useState } from "react";
import { Brand } from "@models/models";
import { useGetBrandByUrlInfoMutation } from "@store/adsSlice";

export default function useGetBrandByUrlInfo(
  slug_or_domain: string,
  path: string,
) {
  const [getBrandByUrlInfo] = useGetBrandByUrlInfoMutation();
  const [brand, setBrand] = useState<Brand>();
  const [status, setStatus] = useState<string>();

  useEffect(() => {
    getBrandByUrlInfo({
      slug_or_domain,
      path,
    }).then((r) => {
      if (r.data) {
        setBrand(r.data?.data);
        setStatus(r.data?.status);
      } else {
        setStatus("not_found");
      }
    });
  }, []);

  return { brand, status };
}
