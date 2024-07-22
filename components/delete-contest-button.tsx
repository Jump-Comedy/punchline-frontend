import ConfirmPromptButton from "@components/confirm-prompt-button";
import { useDeleteContestMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";

export default function DeleteContestButton({
  contestId,
  onDelete,
  classNames,
}: {
  classNames: string;
  contestId: number;
  onDelete: () => void;
}) {
  const [deleteContest] = useDeleteContestMutation();
  const handleDeleteContest = useErrorHandler(
    async () => {
      await deleteContest(contestId).unwrap();
      onDelete();
    },
    { successMessage: "Contest deleted" },
  );

  return (
    <ConfirmPromptButton
      classNames={classNames}
      buttonLabel={"Delete"}
      title={"Delete Contest"}
      description={
        "Are you sure you want to delete this contest? All prizes and entries will also be deleted."
      }
      onConfirm={async () => {
        await handleDeleteContest();
      }}
    />
  );
}
