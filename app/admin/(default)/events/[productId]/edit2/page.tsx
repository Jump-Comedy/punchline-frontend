"use client";
import * as React from "react";
import { useGetProductQuery } from "@store/apiSlice";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import { SelectInput } from "@components/forms/select-input";
import { CheckboxInput } from "@components/forms/checkbox-input";
import useProductCategories from "@hooks/product-categories";
import SelectVenue from "@components/select-venue";
import TiptapEditor from "@components/tiptap-editor";

export default function Page({ params }: any) {
  const { data: product } = useGetProductQuery(params.productId);
  const { productCategories } = useProductCategories();
  if (!product || !productCategories) return <>Loading...</>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLastItem text={`Editing ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Edit Event"}>
        <EventTabs activeId={"edit"} product={product} />
      </PageNameNew>
      <div className={"max-w-sm flex flex-col gap-y-4"}>
        <div>
          <EditableField
            initialValues={{ name: product.title }}
            onSave={async () => undefined}
            display={product.title}
          >
            {(props: any) => (
              <TextInput label="Event Title" name="name" type="text" />
            )}
          </EditableField>
        </div>
        <div>
          <EditableField
            initialValues={{ name: product.title }}
            onSave={async () => undefined}
            display={
              <div
                dangerouslySetInnerHTML={{
                  __html: product.description as string,
                }}
              ></div>
            }
          >
            {(props: any) => (
              <TiptapEditor
                onUpdate={(html: string) => {
                  props.setFieldValue("name", html);
                }}
                content={product.description as string}
              />
            )}
          </EditableField>
        </div>
        <div>
          <EditableField
            initialValues={{ name: product.handle }}
            onSave={async () => undefined}
            display={<div>https://jumpcomedy.com/e/{product.handle}</div>}
          >
            {(props: any) => (
              <div className={"flex join items-center"}>
                <div className={"join-item bg-gray-200 p-3 text-sm rounded"}>
                  https://jumpcomedy.com/e/
                </div>
                <div className={"w-full  join-item"}>
                  <TextInput additionalClassNames={"text-sm"} name={"name"} />
                </div>
              </div>
            )}
          </EditableField>
        </div>

        <div>
          <EditableField
            initialValues={{ name: product.status }}
            onSave={async () => undefined}
            display={product.status}
          >
            {(props: any) => (
              <SelectInput
                label={"Status"}
                name={"name"}
                options={["published", "draft"]}
              />
            )}
          </EditableField>
        </div>
        <div>
          {productCategories.length > 1 && (
            <EditableField
              initialValues={{ name: product.categories.map((pc) => pc.id) }}
              onSave={async () => undefined}
              display={
                <div>
                  {product.categories.map((pc) => (
                    <div key={pc.id} className={"badge badge-sm"}>
                      {pc.name}
                    </div>
                  ))}
                </div>
              }
            >
              {(props: any) => (
                <div>
                  {productCategories.map((pc, idx) => (
                    <CheckboxInput
                      key={pc.id}
                      defaultChecked={product.categories
                        .map((pc) => pc.id)
                        .includes(pc.id)}
                      label={pc.name}
                      name={`name`}
                      value={pc.id}
                    />
                  ))}
                </div>
              )}
            </EditableField>
          )}
        </div>
        <div>
          <EditableField
            initialValues={{
              name: product.venue.id,
              is_virtual: product.is_virtual,
            }}
            onSave={async () => undefined}
            display={product.venue.name}
          >
            {(props: any) => (
              <SelectVenue
                place_id={product.venue?.id}
                place_name={product.venue?.name}
                is_virtual={props.values.is_virtual}
                onVirtualChange={(virtual) => {
                  props.setFieldValue("is_virtual", virtual);
                }}
                onPlaceIdChange={(place_id) =>
                  props.setFieldValue("place_id", place_id)
                }
              />
            )}
          </EditableField>
        </div>
        <div>
          <EditableField
            initialValues={{ name: product.isTaxable }}
            onSave={async () => undefined}
            display={
              <div>
                {product.isTaxable
                  ? "Event is taxable"
                  : "Event is not taxable"}
              </div>
            }
          >
            {(props: any) => (
              <CheckboxInput
                defaultChecked={product.isTaxable}
                label={"Is Taxable?"}
                name={`name`}
              />
            )}
          </EditableField>
        </div>
        <div>
          <EditableField
            initialValues={{ name: product.add_to_cart_message }}
            onSave={async () => undefined}
            display={product.add_to_cart_message}
            emptyDisplay={"Add 'Add to Cart' Message"}
          >
            {(props: any) => (
              <TextInput
                textarea={true}
                name="name"
                label={"Add to Cart Message"}
                placeholder={
                  "This message is displayed in a popup when hitting the Add To Cart button. Leave blank to avoid showing this."
                }
              />
            )}
          </EditableField>
        </div>
      </div>
    </>
  );
}
