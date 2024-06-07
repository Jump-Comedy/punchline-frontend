"use client";
import ContestFormFields, {
  ContestValues,
} from "../../../../../../components/contest-form-fields";
import { useAppDispatch } from "../../../../../../store/store";
import { addError, addSuccess } from "../../../../../../store/messages-slice";
import { scrollToTop } from "../../../../../../utils/scroll-to-top";
import { PageName } from "../../../../../../components/page-name";
import {
  useGetContestQuery,
  useUpdateContestMutation,
} from "../../../../../../store/apiSlice";
import { ContestTabs } from "../../../../../../components/contest-tabs";
import Link from "next/link";
import * as React from "react";
import { useSelector } from "react-redux";
import { selectAccount } from "../../../../../../store/account-slice";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const account = useSelector(selectAccount);
  const dispatch = useAppDispatch();

  const [updateContest] = useUpdateContestMutation();
  const { data: contest } = useGetContestQuery(params.contestId);

  const updateContestHandler = async (values: ContestValues) => {
    try {
      await updateContest(values).unwrap();
      dispatch(addSuccess("Successfully updated contest."));
      scrollToTop();
    } catch (e: any) {
      dispatch(addError(e.data.error));
      scrollToTop();
    }
  };
  if (!contest || !account) return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/contests"} text={"Manage Contests"} />
        <BreadcrumbsLastItem text={"Edit Contest"} />
      </BreadcrumbsWrapper>
      <ContestTabs activeId={"edit"} contestId={params.contestId} />
      <PageName title={"Edit Contest"} />
      <ContestFormFields
        initialValues={{
          id: contest.id,
          accountId: account.id,
          name: contest.name,
          gameId: contest.contestGames[0].game.id,
          winProbability: contest.winProbability,
          prizeDescription: contest.prizeDescription,
          description: contest.description,
          subscribedLostText: contest.subscribedLostText,
          subscribedWonText: contest.subscribedWonText,
          notSubscribedLostText: contest.notSubscribedLostText,
          notSubscribedWonText: contest.notSubscribedWonText,
        }}
        onSubmit={updateContestHandler}
        submitButtonText={"Save Contest"}
      />
    </div>
  );
}
