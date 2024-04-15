import { CheckboxInput } from "../forms/checkbox-input";
import React from "react";
import { metaPlatforms } from "../../models/ad-campaigns";
import { FormikProps } from "formik";

export default function SelectAdPlatformsInput({
  props,
}: {
  props: FormikProps<any>;
}) {
  return (
    <div>
      <span className="label-text">
        Where should ads form this campaign run?
      </span>
      {metaPlatforms.map((type) => (
        <div key={type.id} className={"flex flex-col gap-y-2"}>
          <div>
            <CheckboxInput
              defaultChecked={props.values.platform_ids?.includes(type.id)}
              value={type.id}
              name={`platform_ids`}
              label={type.name}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
