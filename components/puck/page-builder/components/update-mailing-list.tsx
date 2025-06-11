import { SelectInput } from "@components/forms/select-input";
import { useErrorHandler } from "@hooks/error-handler";
import useMailingLists from "@hooks/mailing-lists";
import { useUpdateMailingListMutation } from "@store/adsSlice";
import { Form, Formik } from "formik";

export default function UpdateMailingList({
  campaign_id,
  mailing_list_id,
}: {
  campaign_id: string;
  mailing_list_id: string;
}) {
  const { mailing_lists } = useMailingLists();
  const [updateMailingList] = useUpdateMailingListMutation();
  const doUpdateMailingList = useErrorHandler(
    async (campaign_id: string, mailing_list_id: string) => {
      await updateMailingList({ campaign_id, mailing_list_id }).unwrap();
      window.location.reload();
    },
  );

  if (!mailing_lists) return <div>Loading...</div>;
  return (
    <div>
      {mailing_lists.length > 0 && (
        <Formik
          initialValues={{ mailing_list_id: mailing_list_id }}
          onSubmit={() => undefined}
        >
          {(props) => (
            <Form>
              <SelectInput
                name={"mailing_list_id"}
                options={mailing_lists}
                optionDisplayField={"name"}
                optionValueField={"id"}
                label={"Mailing List"}
                onChange={(e: any) => {
                  doUpdateMailingList(campaign_id, e.target.value);
                }}
              />
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
}
