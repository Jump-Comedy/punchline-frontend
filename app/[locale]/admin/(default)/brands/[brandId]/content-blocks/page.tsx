"use client";
import { PageNameNew } from "@components/page-name-new";
import { useState } from "react";
import {
  useDeleteBrandContentBlockMutation,
  useGetBrandContentBlocksQuery,
} from "@store/adsSlice";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import BrandContentBlockForm from "@components/brand-content-block-form";
import { useErrorHandler } from "@hooks/error-handler";
import { formatDate } from "@jumpcomedy/utils";
import { BrandContentBlock } from "@models/models";
import EmptyListState from "@components/empty-list-state";

export default function Page({ params }: any) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [brand_content_block, setBrandContentBlock] =
    useState<BrandContentBlock>();
  const { data: brand_content_blocks, refetch } = useGetBrandContentBlocksQuery(
    params.brandId,
  );
  const [deleteBrandContentBlock] = useDeleteBrandContentBlockMutation();
  const deleteHandler = useErrorHandler(
    async (id) => {
      await deleteBrandContentBlock(id).unwrap();
      refetch();
    },
    { successMessage: "Successfully deleted" },
  );
  if (!brand_content_blocks) return <></>;

  return (
    <>
      <PageNameNew title={"Content Blocks"}>
        <button
          onClick={() => setShowAddModal(true)}
          className={"btn btn-sm md:btn-md btn-primary"}
        >
          Add Block
        </button>
      </PageNameNew>

      {brand_content_blocks.length !== 0 && (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Title</TableColumn>
              <TableColumn heading={true}>Show in Events</TableColumn>
              <TableColumn heading={true}>Delete</TableColumn>
            </tr>
          </thead>

          {brand_content_blocks.map((b) => (
            <tr key={b.id}>
              <TableColumn>
                <button
                  className={"link"}
                  onClick={() => setBrandContentBlock(b)}
                >
                  {b.content_block.title}
                </button>
                <div className={"text-xs text-gray-500"}>
                  {formatDate(b.inserted_at)}
                </div>
              </TableColumn>
              <TableColumn>{b.is_shown_on_events ? "Yes" : "No"}</TableColumn>
              <TableColumn>
                <ConfirmPromptButton
                  buttonLabel={"Delete"}
                  onConfirm={() => deleteHandler(b.id)}
                  classNames={"btn btn-xs btn-warning"}
                />
              </TableColumn>
            </tr>
          ))}
        </TableWrapper>
      )}
      {brand_content_blocks.length === 0 && (
        <EmptyListState
          list={brand_content_blocks}
          message={"No blocks exist"}
        />
      )}

      {showAddModal && (
        <BrandContentBlockForm
          brand_id={Number(params.brandId)}
          onSave={() => {
            refetch();
            setShowAddModal(false);
          }}
          onClose={() => setShowAddModal(false)}
        />
      )}
      {brand_content_block && (
        <BrandContentBlockForm
          onSave={() => {
            refetch();
            setBrandContentBlock(undefined);
          }}
          brand_content_block={brand_content_block}
          onClose={() => setBrandContentBlock(undefined)}
        />
      )}
    </>
  );
}
