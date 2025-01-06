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
      <figure>
        <img
          src="https://plus.unsplash.com/premium_photo-1679397743807-fae5c6a21ace?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Payment"
        />
      </figure>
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
