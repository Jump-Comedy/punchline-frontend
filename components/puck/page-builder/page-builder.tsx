import { Puck, usePuck } from "@measured/puck";
import React from "react";
import "@measured/puck/puck.css";
import { useErrorHandler } from "@hooks/error-handler";
import { useUpdatePageEditorContentMutation } from "@store/adsSlice";
import Link from "next/link";
import config from "./config";
type PageBuilderProps = {
  title: string;
  editor_content: any;
  page_id: number;
  brand_id: number;
};

function ActionButtons({
  page_id,
  brand_id,
}: {
  page_id: number;
  brand_id: number;
}) {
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
      <Link href={`/admin/brands/${brand_id}/pages`} className={"btn btn-sm"}>
        View All Pages
      </Link>
      <button
        onClick={() => {
          handleUpdatePageEditorContent(page_id, puck.appState.data);
        }}
        type={"button"}
        className={"btn btn-sm btn-primary"}
      >
        Save Page
      </button>
    </div>
  );
}

export default function PageBuilder({
  brand_id,
  page_id,
  title,
  editor_content,
}: PageBuilderProps) {
  return (
    <div className={"mt-20 pt-20"}>
      <Puck
        overrides={{
          headerActions: ({ children }) => (
            <ActionButtons brand_id={brand_id} page_id={page_id} />
          ),
        }}
        headerTitle={title}
        config={config}
        data={editor_content ? editor_content : {}}
      />
    </div>
  );
}
