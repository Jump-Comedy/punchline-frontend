"use client";
import ContestFormFields, {
  ContestValues,
} from "../../../../../components/contest-form-fields";
import { PageName } from "../../../../../components/page-name";
import { useCreateContestMutation } from "../../../../../store/apiSlice";
import { addError, addSuccess } from "../../../../../store/messages-slice";
import { scrollToTop } from "../../../../../utils/scroll-to-top";
import { useAppDispatch } from "../../../../../store/store";
import { useSelector } from "react-redux";
import { selectAccount } from "../../../../../store/account-slice";

export default function Page() {
  const account = useSelector(selectAccount);
  const dispatch = useAppDispatch();

  const [createContest] = useCreateContestMutation();

  const createContestHandler = async (values: ContestValues) => {
    try {
      await createContest(values).unwrap();
      dispatch(addSuccess("Successfully created contest."));
      scrollToTop();
    } catch (e: any) {
      dispatch(addError(e.data.error));
      scrollToTop();
    }
  };
  if (!account) return <div>Loading...</div>;
  return (
    <div>
      <PageName title={"Create Contest"} />
      <ContestFormFields
        initialValues={{
          accountId: account.id,
          name: "",
          gameId: "",
          winProbability: 10,
          prizeDescription: "",
          description: "",
          notSubscribedLostText: "Sorry, better luck next time!",
          notSubscribedWonText: "Congrats! You've won a prize.",
          subscribedLostText: `Thank you for playing! Though you didn't win the grand prize, you still got some free tickets to a future show.`,
          subscribedWonText:
            "Congrats! Not only did you win the prize but you also are getting free tickets to an upcoming show.",
        }}
        onSubmit={createContestHandler}
        submitButtonText={"Create Contest"}
      />
    </div>
  );
}
