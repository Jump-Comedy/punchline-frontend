"use client";
import usePage from "@hooks/page";
import PageBuilder from "@components/puck/page-builder/page-builder";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";

export default function Page({ params }: any) {
  const { page } = usePage(params.pageId);
  const account = useSelector(selectAccount);
  if (!page || !account) return <div>Loading...</div>;
  return (
    <div>
      <PageBuilder
        brand_id={params.brandId}
        page_id={page.id}
        title={page.name}
        editor_content={page.editor_content}
      />
    </div>
  );
}
