import { useSwapPartialTicketsMutation } from "@store/apiSlice";
import { useState } from "react";
import { Form, Formik } from "formik";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { useErrorHandler } from "@hooks/error-handler";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { formatDate } from "@jumpcomedy/utils";
import { useGetTicketsQuery } from "@store/adsSlice";

export type SwapPartialTickets = {
  order_id: string;
  variant_swapping_in: string;
  line_item_swapping_out: string;
  onCancel: () => void;
  onSuccess: () => void;
};
export default function SwapPartialTickets({
  order_id,
  variant_swapping_in,
  line_item_swapping_out,
  onCancel,
  onSuccess,
}: SwapPartialTickets) {
  const { data: tickets } = useGetTicketsQuery({ orderId: order_id });
  const [submitting, setSubmitting] = useState(false);
  const [swapPartialTickets] = useSwapPartialTicketsMutation();

  const handleSwapPartialTickets = useErrorHandler(
    async (values: { ticket_ids: string[]; variant_id: string }) => {
      setSubmitting(true);
      await swapPartialTickets(values).unwrap();
      onSuccess();
      setSubmitting(false);
    },
    {
      successMessage:
        "Tickets swapped - the customer has been sent updated tickets.",
      onErrorHandler: () => setSubmitting(false),
    },
  );

  return (
    <>
      <dialog className="modal modal-open">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Swap Tickets</h3>
          {tickets ? (
            <>
              <p className="py-4">
                <Formik
                  onSubmit={handleSwapPartialTickets}
                  initialValues={{
                    variant_id: variant_swapping_in,
                    ticket_ids: [],
                  }}
                >
                  <Form>
                    <table className={"table"}>
                      <thead>
                        <tr>
                          <th>Ticket</th>
                          <th>Event & Showtime</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tickets
                          .filter(
                            (t) => t.line_item_id === line_item_swapping_out,
                          )
                          .map((t) => (
                            <tr key={t.id}>
                              <td>
                                <CheckboxInput
                                  label={t.id.slice(-4)}
                                  name={"ticket_ids"}
                                  value={t.id}
                                />
                              </td>
                              <td>
                                <div>{t.productVariant.product.title} </div>
                                <span className={"text-xs text-gray-500"}>
                                  {formatDate(t.productVariant.startsAt)}
                                </span>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                    <div className="modal-action">
                      <SubmitCancelActions
                        submitLabel={"Move Tickets"}
                        onCancel={() => onCancel()}
                        submitting={submitting}
                      />
                    </div>
                  </Form>
                </Formik>
              </p>
            </>
          ) : (
            <div>Loading....</div>
          )}
        </div>
      </dialog>
    </>
  );
}
