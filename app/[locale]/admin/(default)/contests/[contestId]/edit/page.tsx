"use client";
import { ContestTabs } from "@components/contest-tabs";
import Link from "next/link";
import * as React from "react";
import { useRef, useState } from "react";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import {
  UpdateContestRequest,
  useGetContestQuery,
  useGetGamesQuery,
  useUpdateContestMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import { SelectInput } from "@components/forms/select-input";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import { CONTEST_ENTRY_RULES } from "@utils/reference";
import ConfigureGame from "@components/configure-game";
import { PageNameNew } from "@components/page-name-new";
import TiptapEditor from "@components/tiptap-editor";
import CopyUrl from "@components/copy-url";
import { FaExternalLinkAlt } from "react-icons/fa";
import DeleteContestButton from "@components/delete-contest-button";
import { useRouter } from "next/navigation";
import { useAccount } from "@hooks/account";

export default function Page({ params }: any) {
  const { data: games } = useGetGamesQuery();
  const [updateContest] = useUpdateContestMutation();
  const { data: contest, refetch } = useGetContestQuery(params.contestId);
  const [configureGameId, setConfigureGameId] = useState<number>();
  const formRef = useRef<any>();
  const router = useRouter();
  const { account } = useAccount();

  const handleUpdateContest = useErrorHandler(
    async (values: UpdateContestRequest) => {
      await updateContest(values).unwrap();
      refetch();
    },
    {
      successMessage: (
        <div>
          Contest saved -{" "}
          <a
            className={"link"}
            target={"_blank"}
            href={`/store/play?key=${contest?.id}`}
          >
            view contest page in new window.
          </a>
        </div>
      ),
      successDisplay: "alert",
    },
  );
  if (!contest || !games || !account) return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/contests"} text={"Manage Contests"} />
        <BreadcrumbsLastItem text={"Edit Contest"} />
      </BreadcrumbsWrapper>
      <ContestTabs activeId={"edit"} contestId={params.contestId} />
      <PageNameNew title={"Edit Contest"}>
        <div className={"flex gap-x-2"}>
          <Link
            target={"_blank"}
            className={"btn btn-accent btn-sm flex items-center"}
            href={`${account.platform.base_url}/store/play?key=${contest.key}`}
          >
            <div>Preview</div>
            <div>
              <FaExternalLinkAlt />
            </div>
          </Link>
          <div>
            <CopyUrl path={`/store/play?key=${contest.key}`}>
              <div className={"btn btn-accent btn-sm"}>URL / QR Code</div>
            </CopyUrl>
          </div>
          <div>
            <DeleteContestButton
              classNames={"btn btn-sm btn-warning"}
              contestId={contest.id}
              onDelete={() => {
                router.push("/admin/contests");
              }}
            />
          </div>
        </div>
      </PageNameNew>
      <div className={"flex flex-row gap-x-6"}>
        <div className={"flex flex-col w-1/2"}>
          <Formik
            innerRef={formRef}
            initialValues={{
              id: contest.id,
              name: contest.name,
              game_id: contest.game.id,
              description: contest.description,
              not_subscribed_lost_text: contest.not_subscribed_lost_text,
              subscribed_lost_text: contest.subscribed_lost_text,
              thumbnail: contest.thumbnail,
              terms: contest.terms,
              rules: contest.rules,
              marketing_opt_in_prompt: contest.marketing_opt_in_prompt,
              entry_rule: contest.entry_rule,
              game_config: contest.game_config,
              lost_image: contest.lost_image,
            }}
            onSubmit={handleUpdateContest}
          >
            {(props) => (
              <Form className={"flex flex-col gap-y-6"}>
                <div>
                  <div className={"label-text mb-1"}>Game</div>
                  <div className={"flex gap-x-2 items-center"}>
                    <div className={""}>{contest.game.name}</div>
                    <div>
                      <button
                        type={"button"}
                        className={"link text-xs"}
                        onClick={() => setConfigureGameId(contest.game.id)}
                      >
                        Configure
                      </button>
                    </div>
                  </div>
                </div>
                <TextInput label={"Name"} name={"name"} />
                <SelectInput
                  defaultDisplay={"Select Rule"}
                  defaultDisplayValue={""}
                  label="Entry Rule"
                  name="entry_rule"
                  options={CONTEST_ENTRY_RULES}
                  optionValueField={"id"}
                  optionDisplayField={"name"}
                />
                <SingleImageUploadAndDisplay
                  instructions={"Header Image"}
                  formProps={props}
                  name={"thumbnail"}
                />
                <TextInput
                  textarea={true}
                  label={"Description"}
                  name={"description"}
                />
                <TextInput
                  label={
                    "Marketing Opt-In Text (appears next to opt-in checkbox)"
                  }
                  name={"marketing_opt_in_prompt"}
                />
                <div className={"mb-10"}>
                  <div className={"label-text mb-1"}>Rules</div>
                  <TiptapEditor
                    onUpdate={(html: string) => {
                      props.setFieldValue("rules", html);
                    }}
                    content={props.values.rules as string}
                  />
                </div>
                <div className={"mb-10"}>
                  <div className={"label-text mb-1"}>Terms and Conditions</div>
                  <TiptapEditor
                    height={300}
                    onUpdate={(html: string) => {
                      props.setFieldValue("terms", html);
                    }}
                    content={props.values.terms as string}
                  />
                </div>
                <SingleImageUploadAndDisplay
                  instructions={"Image seen when prize not won"}
                  formProps={props}
                  name={"lost_image"}
                />
                <TextInput
                  label={
                    "Message for people who subscribed and lost the contest."
                  }
                  name={"subscribed_lost_text"}
                />
                <TextInput
                  label={
                    "Message for people who did not subscribe and lost the contest."
                  }
                  name={"marketing_blurb"}
                />
                <div className={"flex flex-row gap-4"}>
                  <button type="submit" className={"btn btn-primary"}>
                    Save Contest
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
      {configureGameId && (
        <ConfigureGame
          game_id={configureGameId}
          contest_id={contest.id}
          onSave={(values) => {
            formRef.current.setFieldValue("game_config", values);
            setConfigureGameId(undefined);
          }}
          onCancel={() => setConfigureGameId(undefined)}
        />
      )}
    </div>
  );
}
