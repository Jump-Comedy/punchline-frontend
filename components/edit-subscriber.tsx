import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import { useSaveSubscriberMutation } from "@store/apiSlice";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import CountryField from "./forms/countries-field";
import ProvincesField from "./forms/provinces-field";
import { useErrorHandler } from "@hooks/error-handler";
import { ToastContainer } from "react-toastify";
import { Subscriber } from "@models/models";
import ParticipantsField from "./forms/participants-field";
import { useLazyGetSubscriberQuery } from "@store/adsSlice";

type EditSubscriberProps = {
  subscriberId: string;
  onUpdate?: () => void;
  subscriptionId: string;
};

export type SubscriberValues = {
  email: string;
  subscriberId: string;
  city: string;
  province: string;
  country: string;
  activities: {
    subscriptionId: string;
    participantId: string;
  }[];
};
export default function EditSubscriber({
  subscriberId,
  onUpdate,
  subscriptionId,
}: EditSubscriberProps) {
  const [getSubscriber] = useLazyGetSubscriberQuery();
  const [subscriber, setSubscriber] = useState<Subscriber>();
  const [editing, setEditing] = useState(false);
  const [render, setRender] = useState(0);
  const [saveSubscriber] = useSaveSubscriberMutation();

  const loadSubscriber = useCallback((subscriberId: string) => {
    getSubscriber(subscriberId).then((r) => {
      setSubscriber(r.data);
    });
  }, []);

  useEffect(() => {
    if (!editing) return;
    loadSubscriber(subscriberId);
  }, [editing]);

  useEffect(() => {
    if (render > 0) {
      loadSubscriber(subscriberId);
    }
  }, [render]);

  const save = useCallback(
    useErrorHandler(
      async (values: SubscriberValues) => {
        await saveSubscriber(values).unwrap();
        setEditing(false);
        if (onUpdate) {
          onUpdate();
        }
        setRender((r) => r + 1);
      },
      { successMessage: "Subscriber saved" },
    ),
    [],
  );

  return (
    <>
      <button className={"link"} onClick={() => setEditing(true)}>
        Edit
      </button>
      {subscriber && editing && (
        <dialog className={`modal ${editing ? "modal-open" : ""}`}>
          <div className="modal-box overflow-visible">
            <Formik
              initialValues={{
                ...subscriber,
                activities: [],
                subscriberId: subscriber.id,
              }}
              onSubmit={save}
            >
              {(props) => (
                <Form>
                  <h3 className="font-bold text-lg">{subscriber.name}</h3>
                  <div className="flex flex-col gap-4">
                    <TextInput label={"Email"} name={"email"} />
                    <TextInput label={"City"} name={"city"} />
                    <ProvincesField />
                    <CountryField />
                    <div className={"flex gap-x-2"}>
                      {subscriber.subscriptions
                        .filter((s) => s.id === subscriptionId)
                        .flatMap((s) =>
                          s.activities
                            .filter((a) => !!a.participant)
                            .map((p) => (
                              <div key={p.id} className={"badge badge-accent"}>
                                {p.participant.name}
                              </div>
                            )),
                        )}
                    </div>
                    <ParticipantsField
                      label={"Add Comics"}
                      defaultValues={[]}
                      onChange={(data: { id: string }[]) => {
                        const activities = data.map((d: { id: string }) => ({
                          subscriptionId,
                          participantId: d.id,
                        }));
                        props.setFieldValue("activities", activities);
                      }}
                    />
                  </div>
                  <div className="modal-action">
                    <div className={"flex gap-4"}>
                      <button
                        type={"button"}
                        className="btn"
                        onClick={() => setEditing(false)}
                      >
                        Close
                      </button>
                      <button className="btn btn-primary">Save</button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}
      <ToastContainer />
    </>
  );
}
