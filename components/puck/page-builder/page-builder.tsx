import { Puck, usePuck } from "@measured/puck";
import React from "react";
import "@measured/puck/puck.css";
import { useErrorHandler } from "@hooks/error-handler";
import { useUpdatePageEditorContentMutation } from "@store/adsSlice";
import Link from "next/link";
import config from "./config";
import { Page } from "@models/models";

type PageBuilderProps = {
  title: string;
  page: Page;
};

function ActionButtons({ page }: { page: Page }) {
  const puck = usePuck();
  const [updatePageEditorContent] = useUpdatePageEditorContentMutation();
  const handleUpdatePageEditorContent = useErrorHandler(
    async (page_id: number, editor_content: any) => {
      await updatePageEditorContent({
        editor_content: JSON.stringify(editor_content),
        page_id,
      }).unwrap();
    },
    { successMessage: "Page saved." },
  );

  return (
    <div className={"flex gap-x-2"}>
      <Link
        target={"_blank"}
        href={`/b/${page.brand.slug}/${page.slug}`}
        className={"btn btn-sm"}
      >
        Preview
      </Link>
      <Link
        href={`/admin/brands/${page.brand.id}/pages`}
        className={"btn btn-sm"}
      >
        View All Pages
      </Link>
      <button
        onClick={() => {
          handleUpdatePageEditorContent(page.id, puck.appState.data);
        }}
        type={"button"}
        className={"btn btn-sm btn-primary"}
      >
        Save Page
      </button>
    </div>
  );
}

export default function PageBuilder({ title, page }: PageBuilderProps) {
  return (
    <div className={"mt-20 pt-20"}>
      <Puck
        overrides={{
          headerActions: ({ children }) => <ActionButtons page={page} />,
        }}
        headerTitle={title}
        config={config}
        data={page.editor_content ? (page.editor_content as any) : {}}
      />
    </div>
  );
}
