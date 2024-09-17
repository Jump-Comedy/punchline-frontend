"use client";
import { PageNameNew } from "../../../../../../components/page-name-new";
import React, { useEffect, useState } from "react";
import ParticipantProfile from "../../../../../../components/participant-profile";
import { useGetParticipantsQuery } from "../../../../../../store/apiSlice";
import { Form, Formik } from "formik";
import { SelectInput } from "../../../../../../components/forms/select-input";
import { ParticipantUser } from "../../../../../../models/models";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Comic Profile");
  const { data: participants, refetch } = useGetParticipantsQuery();
  const [participant, setParticipant] = useState<ParticipantUser>();
  useEffect(() => {
    if (!participants) return;
    if (participant) {
      setParticipant(participants.find((p) => p.id === participant.id));
    } else {
      setParticipant(participants[0]);
    }
  }, [participants]);
  if (!participants || !participant) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={`Manage Profile: ${participant.name}`}>
        {participants.length > 1 && (
          <div>
            <Formik
              initialValues={{ participantId: participant.id }}
              onSubmit={(values: { participantId: string }) => {}}
            >
              {(props) => (
                <Form>
                  <SelectInput
                    name="participantId"
                    onChange={(e: any) => {
                      props.handleChange(e);
                      setParticipant(
                        participants.find((p) => p.id === e.target.value),
                      );
                    }}
                    options={participants}
                    optionDisplayField={"name"}
                    optionValueField={"id"}
                  />
                </Form>
              )}
            </Formik>
          </div>
        )}
      </PageNameNew>
      <ParticipantProfile
        onParticipantUpdate={() => refetch()}
        participantId={participant.id}
      />
    </>
  );
}
