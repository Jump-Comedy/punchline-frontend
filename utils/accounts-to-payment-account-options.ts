import { Account } from "../models/models";

export type PaymentAccountOption = {
  name: string;
  id: string;
};

export default function (accounts: Account[]): PaymentAccountOption[] {
  const options = [];
  for (const account of accounts) {
    for (const pd of account.paymentDestinations) {
      options.push({
        id: pd.id,
        name: `${account.name} - ${pd.paymentAccountId}`,
      });
    }
  }
  return options;
}
