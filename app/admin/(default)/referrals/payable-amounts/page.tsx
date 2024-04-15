"use client";
import { useReferralAmounts } from "../../../../../hooks/referral-amounts";
import { PageName } from "../../../../../components/page-name";
import { ReferralTabs } from "../../../../../components/referral-tabs";
import {
  PaymentTransactionStatus,
  ReferralFeeAmounts,
} from "../../../../../models/models";
import { formatAmount } from "../../../../../utils/price";

function hasReferrals(referrals: ReferralFeeAmounts[]): boolean {
  return referrals.some((r) => r.amounts.length !== 0);
}
export default function Page() {
  const referrals = useReferralAmounts();
  if (!referrals) return <div></div>;
  return (
    <>
      <ReferralTabs activeId={"payable-amounts"} />
      <PageName title={"Payable"} />
      <div className={"flex gap-4"}>
        {referrals.map((r) => (
          <div key={r.type}>
            {r.amounts.map((a) => (
              <div key={a.currency}>
                <div className="stats shadow">
                  <div className="stat">
                    <div className="stat-title">
                      {r.type === PaymentTransactionStatus.settled &&
                        "Paid Out"}
                    </div>
                    <div className="stat-title">
                      {r.type === PaymentTransactionStatus.unsettled &&
                        "Unpaid"}
                    </div>
                    <div className="stat-value">
                      {formatAmount(a.currency, a.amount)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      {!hasReferrals(referrals) && (
        <div>
          You have no referrals right now - you get paid per ticket sale for
          anyone you refer to JumpComedy.com. Email info@mycomedytickets.com for
          more.
        </div>
      )}
    </>
  );
}
