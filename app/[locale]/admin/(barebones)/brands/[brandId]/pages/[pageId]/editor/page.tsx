"use client";
import usePage from "@hooks/page";
import PageBuilder from "@components/puck/page-builder/page-builder";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useEffect, use } from "react";

export default function Page(props: any) {
  const params = use(props.params);
  const { page } = usePage(params.pageId);
  const account = useSelector(selectAccount);
  useEffect(() => {
    if (!page) return;
    localStorage.setItem("brand_id", page.brand.id + "");
  }, [page]);
  if (!page || !account) return <div>Loading...</div>;
  return (
    <div>
      <PageBuilder page={page} title={page.name} />
    </div>
  );
}
