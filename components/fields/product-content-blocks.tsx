import React from "react";
import { useState } from "react";
import {
  useDeleteProductContentBlockMutation,
  useGetProductContentBlocksQuery,
} from "@store/adsSlice";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import ProductContentBlockForm from "@components/product-content-block-form";
import { useErrorHandler } from "@hooks/error-handler";
import { ProductContentBlock } from "@models/models";
import { UpdateProductAttributeComponentProps } from "@hooks/update-product-attribute";
import GridItem from "@components/grid-item";
import { FaX } from "react-icons/fa6";

export default function ProductContentBlocks({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [product_content_block, setProductContentBlock] =
    useState<ProductContentBlock>();
  const { data: product_content_blocks, refetch } =
    useGetProductContentBlocksQuery({
      product_id: product.id,
      type: "quick-links",
    });
  const [deleteBrandContentBlock] = useDeleteProductContentBlockMutation();
  const deleteHandler = useErrorHandler(
    async (id) => {
      await deleteBrandContentBlock(id).unwrap();
      refetch();
      if (onSave) onSave();
    },
    { successMessage: "Successfully deleted" },
  );
  if (!product_content_blocks) return <></>;

  return (
    <>
      <GridItem
        label={"Quick Links"}
        tooltip={
          "This info shows up as links right underneath the title on the event page. Use it to convey important info that you don't want cluttering up the description"
        }
      >
        <div className={"flex gap-x-2"}>
          {product_content_blocks.length !== 0 && (
            <>
              {product_content_blocks.map((b) => (
                <React.Fragment key={b.id}>
                  <button
                    className={"link"}
                    onClick={() => setProductContentBlock(b)}
                  >
                    {b.content_block.title}
                  </button>
                  <ConfirmPromptButton
                    classNames={""}
                    buttonLabel={
                      <div>
                        <FaX />
                      </div>
                    }
                    onConfirm={() => deleteHandler(b.id)}
                  />
                </React.Fragment>
              ))}
            </>
          )}
          <button
            className={"btn btn-xs"}
            onClick={() => setShowAddModal(true)}
          >
            Add
          </button>
        </div>
      </GridItem>

      {showAddModal && (
        <ProductContentBlockForm
          product_id={product.id}
          onSave={() => {
            refetch();
            setShowAddModal(false);
            if (onSave) onSave();
          }}
          onClose={() => setShowAddModal(false)}
        />
      )}
      {product_content_block && (
        <ProductContentBlockForm
          onSave={() => {
            refetch();
            setProductContentBlock(undefined);
            if (onSave) onSave();
          }}
          product_content_block={product_content_block}
          onClose={() => setProductContentBlock(undefined)}
        />
      )}
    </>
  );
}
