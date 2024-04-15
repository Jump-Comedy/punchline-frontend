type CampaignStepsProps = {
  campaignId?: string;
  step: number;
  skipDesignSelect?: boolean;
};
export default function CampaignSteps({
  campaignId,
  step,
  skipDesignSelect,
}: CampaignStepsProps) {
  return (
    <div className={"bordered rounded-xl text-center p-4"}>
      <ul className="steps w-full">
        {!skipDesignSelect ? (
          <li className={`step ${step > 0 ? "step-primary" : ""}`}>
            Select Design
          </li>
        ) : (
          ""
        )}
        <li className={`step ${step > 1 ? "step-primary" : ""}`}>
          Design Email
        </li>
        <li className={`step ${step > 2 ? "step-primary" : ""}`}>
          Select Recipients
        </li>
        <li className={`step ${step > 3 ? "step-primary" : ""}`}>Review</li>
        <li className={`step ${step > 4 ? "step-primary" : ""}`}>Finished</li>
      </ul>
    </div>
  );
}
