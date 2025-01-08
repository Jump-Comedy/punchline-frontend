import { PaymentDestination } from "@models/models";

export default function PaymentDestinationInfo({
  destination,
  change_label,
  onClick,
}: {
  destination: PaymentDestination;
  change_label: string;
  onClick: () => void;
}) {
  return (
    <div className="card card-compact bg-base-100 w-96 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">
          {destination.description_info.name} (
          {destination.description_info.entity_type})
        </h2>
        <p>{destination.description_info.payment_method}</p>
        <div className="card-actions justify-end">
          <button type={"button"} className="btn btn-primary" onClick={onClick}>
            {change_label}
          </button>
        </div>
      </div>
    </div>
  );
}
