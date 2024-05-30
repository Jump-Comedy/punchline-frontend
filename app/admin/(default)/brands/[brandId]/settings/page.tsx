"use client";
import React from "react";
import { PageNameNew } from "@components/page-name-new";
import useBrand from "@hooks/brand";
import { useAddBrandDomainMutation } from "@store/adsSlice";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import DomainStatus from "@components/domain-status";

export default function Page({ params }: any) {
  const { brand, refetch } = useBrand(params.brandId);

  const [updateBrandDomain] = useAddBrandDomainMutation();
  const handleUpdateBrandDomain = useErrorHandler(
    async (values) => {
      if (!brand) return;
      await updateBrandDomain({
        domain: values.domain,
        brand_id: brand.id,
      }).unwrap();
      refetch();
    },
    { successMessage: "Successfully updated domain name." },
  );
  if (!brand) return <div>Loading...</div>;

  return (
    <div>
      <PageNameNew title={"Brand Settings"} />

      <div className="overflow-x-auto">
        <table className="table table-lg">
          <tbody>
            <tr>
              <th>Domain</th>
              <td>
                <div className={"flex items-center gap-x-2"}>
                  <div>
                    <EditableField
                      initialValues={{ domain: brand.domain }}
                      display={brand.domain}
                      onSave={handleUpdateBrandDomain}
                      emptyDisplay={"Add Domain"}
                    >
                      {(props: any) => <TextInput name={"domain"} />}
                    </EditableField>
                  </div>
                  {brand.domain && (
                    <div>
                      <DomainStatus domain={brand.domain} />
                    </div>
                  )}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
