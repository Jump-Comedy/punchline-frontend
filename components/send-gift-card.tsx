import { Form, Formik } from "formik";
import React, { useState } from "react";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import { SendGiftCardRequest, useSendGiftCardMutation } from "@store/adsSlice";

export default function SendGiftCard({
  giftCardId,
  onSend,
}: {
  giftCardId: string;
  onSend: () => void;
}) {
  const [showModal, setShowModal] = useState(false);
  const [sendGiftCard] = useSendGiftCardMutation();
  const handleSendGiftCard = useErrorHandler(
    async (values: SendGiftCardRequest) => {
      await sendGiftCard(values).unwrap();
      setShowModal(false);
      onSend();
    },
    {
      successMessage: "Gift card sent",
    },
  );
  return (
    <>
      {showModal ? (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <Formik
              initialValues={{
                gift_card_id: giftCardId,
                email: "",
                email_subject: "You've been sent a gift card",
                email_content: "Enjoy your gift card!",
              }}
              onSubmit={handleSendGiftCard}
            >
              {
                <Form>
                  <h3 className="font-bold text-lg">Send Gift Card</h3>
                  <p className="py-4">
                    Enter the recipient&apos;s info and we&apos;ll send them an
                    email with the gift card.
                  </p>
                  <TextInput name={"email"} label={"Email"} />
                  <TextInput name={"email_subject"} label={"Subject"} />
                  <TextInput
                    textarea={true}
                    name={"email_content"}
                    label={"Message"}
                  />
                  <div className="modal-action">
                    <button
                      type={"button"}
                      className="btn"
                      onClick={() => setShowModal(false)}
                    >
                      Close
                    </button>
                    <button>
                      <button className={"btn btn-primary"}>Send</button>
                    </button>
                  </div>
                </Form>
              }
            </Formik>
          </div>
        </dialog>
      ) : (
        <button
          className={"btn btn-primary"}
          onClick={() => setShowModal(true)}
        >
          Send to Friend
        </button>
      )}
    </>
  );
}
