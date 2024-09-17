"use client";
import { useState } from "react";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableColumn from "../../../../components/tables/table-column";
import EmptyListState from "../../../../components/empty-list-state";
import { makeSlugUrl } from "../../../../utils/slug";
import AddCategory from "../../../../components/add-category";
import { FaLink } from "react-icons/fa";
import Link from "next/link";
import EditCategory from "../../../../components/edit-category";
import TableLink from "../../../../components/tables/table-link";
import { formatDate } from "../../../../utils/date";
import { PageNameNew } from "../../../../components/page-name-new";
import useProductCategories from "../../../../hooks/product-categories";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Categories");
  const { productCategories: categories, refetch } = useProductCategories();
  const [showCreateCategoryModal, setShowCreateCategoryModal] = useState(false);
  const [categoryId, setCategoryId] = useState("");

  if (!categories) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Categories"}>
        <button
          className={"btn btn-primary"}
          onClick={() => setShowCreateCategoryModal(true)}
        >
          Add Category
        </button>
      </PageNameNew>
      <p>
        Categories are mostly used to group events so that they can be packaged
        as part of Gift Cards or Passes. You can also use categories to display
        a subset of events on pages you create using Brands & Pages.
      </p>
      {categories.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>URL</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {categories.map((c) => (
              <tr key={c.id}>
                <TableColumn>
                  <TableLink
                    href={"#"}
                    onClick={(e: any) => {
                      e.preventDefault();
                      setCategoryId(c.id);
                    }}
                  >
                    {c.name}
                  </TableLink>
                  <div className={"text-xs text-gray500"}>
                    {formatDate(c.created_at)}
                  </div>
                </TableColumn>
                <TableColumn>
                  <div className={"flex gap-x-4 items-center"}>
                    <div>{makeSlugUrl(`x/${c.handle}`)}</div>{" "}
                    <Link target={"_blank"} href={makeSlugUrl(`x/${c.handle}`)}>
                      <FaLink />
                    </Link>
                  </div>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={categories} message={"No categories found"} />
      )}

      {showCreateCategoryModal && (
        <AddCategory
          onClose={() => setShowCreateCategoryModal(false)}
          onComplete={() => {
            setShowCreateCategoryModal(false);
            refetch();
          }}
        />
      )}
      {categoryId && (
        <EditCategory
          categoryId={categoryId}
          onClose={() => setCategoryId("")}
          onComplete={() => {
            setCategoryId("");
            refetch();
          }}
        />
      )}
    </>
  );
}
