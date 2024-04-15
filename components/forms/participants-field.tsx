import { DropdownMultipleCombobox } from "../participant-picker";
import { useGetAllParticipantsQuery } from "../../store/apiSlice";
import { ParticipantUser } from "../../models/models";
import * as React from "react";

type ParticipantsFieldProps = {
  defaultValues: ParticipantUser[];
  onChange: (e: any) => void;
  label?: string;
};
export default function ParticipantsField({
  defaultValues,
  onChange,
  label,
}: ParticipantsFieldProps) {
  const { data: participants } = useGetAllParticipantsQuery();

  if (!participants) return <div>Loading...</div>;
  return (
    <>
      <div className={"form-control"}>
        <div className={"label"}>
          <span className={"label-text"}>{label ? label : "Comics"}</span>
        </div>
        <DropdownMultipleCombobox
          participants={participants}
          defaultValues={defaultValues}
          onChange={onChange}
        />
      </div>
    </>
  );
}
