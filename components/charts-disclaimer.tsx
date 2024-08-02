import { Message } from "@components/message";

export default function ChartsDisclaimer() {
  return (
    <div className={"my-4"}>
      <Message
        title={"Note about Charts"}
        message={
          "Charts are to evaluate trends over a longer period of time. The data here is about 95% accurate and should not be used for financial calculations. Consult the Sales Summary for 100% accurate calculations."
        }
        type={"warning"}
      />
    </div>
  );
}
