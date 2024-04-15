import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { useCreateSeatingChartMutation } from "../store/apiSlice";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "../utils/toast-options";
import { useRouter } from "next/navigation";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

type SeatingChartValues = {
  accountId: string;
  name: string;
};

type CreateSeatingChartProps = {
  onClose: () => void;
};
export default function CreateSeatingChart({
  onClose,
}: CreateSeatingChartProps) {
  const account = useSelector(selectAccount);
  const [createSeatingChart] = useCreateSeatingChartMutation();
  const router = useRouter();
  const submit = useToastErrorHandler(async (values: SeatingChartValues) => {
    const seatingChart = await createSeatingChart(values).unwrap();
    onClose();
    router.push(`/admin/seating-charts/${seatingChart.id}`);
  }, "Successfully created seating chart.");

  if (!account) return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      {/* Open the modal using ID.showModal() method */}
      <dialog className={`modal modal-open`}>
        <div className="modal-box">
          <h3 className="font-bold text-lg">Create Seating Chart</h3>
          <p className="py-4">Enter a Name</p>
          <Formik
            initialValues={{ name: "", accountId: account.id }}
            onSubmit={submit}
          >
            {(props) => (
              <Form>
                <TextInput name={"name"} label={"Name"} />
                <div className="modal-action">
                  <button
                    type={"button"}
                    className="btn btn-ghost"
                    onClick={onClose}
                  >
                    Close
                  </button>
                  <button className="btn btn-primary">Submit</button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </dialog>
    </>
  );
}
