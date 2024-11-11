import { useTranslations } from "use-intl";

export default function CheckoutTermsOfService({
  marketingOptIn,
  onClose,
}: {
  marketingOptIn: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("CheckoutTermsOfService");
  return (
    <dialog
      className={`modal-open modal modal-bottom sm:modal-middle  text-xs`}
    >
      <div className="modal-box">
        <div className={"flex flex-row gap-x-6 items-center"}>
          <h3 className="font-bold text-xl">{t("title")}</h3>
          <button
            type={"button"}
            onClick={() => onClose()}
            className="btn btn-secondary btn-md"
          >
            Close
          </button>
        </div>
        <p className={"my-2"}>
          We will send you {marketingOptIn ? "two" : "three"} emails:
        </p>
        <ol className={"list-decimal ml-4"}>
          <li className={"py-2"}>
            One with your tickets in them. This will contain a PDF and an
            invoice. You can show this email at the door.
          </li>
          <li className={"py-2"}>
            One to ask for a review of the show you just watched.
          </li>
          {!marketingOptIn && (
            <li className={"py-2"}>
              One with info about other shows{" "}
              <strong>very closely related</strong> to the one you purchased
              (usually at the same venue/city). You can click the
              &apos;Unsubscribe&apos; link in this email to never hear from us
              again. If you don&apos;t, we&apos;ll send occasional (and
              relevant) emails to you which you can unsubscribe from any time.
            </li>
          )}
        </ol>
        <p className={"my-2"}>Also note that:</p>
        <ol className={"list-decimal ml-4"}>
          <li className={"py-2"}>
            <strong>Refunds:</strong> Refunds can be requested by logging into
            your account or by replying to the order email. Service fees and any
            tax charged on service fee is not refundable.
          </li>
          <li className={"py-2"}>
            <strong>Cancellations:</strong> Cancellations are handled by the
            venue/promoter directly, you&apos;ll receive an email from them.
          </li>
          <li className={"py-2"}>
            <strong>TV/Filming:</strong> Some events are recorded and ticket
            buyers may be on TV.
          </li>
          <li className={"py-2"}>
            <strong>Privacy: </strong> We never give or sell your email or
            personal info to anyone.
          </li>
        </ol>
      </div>
    </dialog>
  );
}
