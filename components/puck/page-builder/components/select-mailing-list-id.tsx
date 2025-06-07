import { useEffect } from "react";
import useMailingLists from "@hooks/mailing-lists";

export default function SelectMailingListId({
  onSelectMailingList,
}: {
  onSelectMailingList: (value: string) => void;
}) {
  const { mailing_lists } = useMailingLists();

  // This page builder is planned to be moved to Elixir so just
  // assuming its the first list is not great, but not many people will
  // have multiple lists, and even less will use the page builder.
  useEffect(() => {
    if (mailing_lists) {
      onSelectMailingList(mailing_lists[0].id);
    }
  }, [mailing_lists]);

  return <div></div>;
}
