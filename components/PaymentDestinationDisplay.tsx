import React from 'react';
import { useGetProductPaymentDestinationsQuery } from '../store/adsSlice';
import { PaymentDestinationInfo } from '@components/PaymentDestinationInfo';

type Props = {
  productId: string;
};

export const PaymentDestinationDisplay: React.FC<Props> = ({ productId }) => {
  const { data, isLoading, error } = useGetProductPaymentDestinationsQuery(productId);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading payment destinations</div>;
  if (!data) return null;

  const allVariantsUseAccountLevel = data.variant_payment_destinations.every(
    variant => variant.is_variant_payment_destination_at_account_level
  );

  const anyVariantHasOwnDestination = data.variant_payment_destinations.some(
    variant => variant.is_variant_payment_destination_at_variant_level
  );

  const productUsesOwnDestination = data.is_product_payment_destination_at_product_level;

  if (allVariantsUseAccountLevel && !productUsesOwnDestination) {
    return (
      <div className="p-4">
        <h3 className="font-semibold mb-2">Account-Level Payment Destination Used</h3>
        <p className="mb-4">All variants and the product use the account's payment destination:</p>
        {data.product_payment_destination && (
          <PaymentDestinationInfo destination={data.product_payment_destination} />
        )}
      </div>
    );
  }

  if (productUsesOwnDestination && !anyVariantHasOwnDestination) {
    return (
      <div className="p-4">
        <h3 className="font-semibold mb-2">Product-Specific Payment Destination</h3>
        <p className="mb-4">This product uses a different payment destination than the account:</p>
        {data.product_payment_destination && (
          <PaymentDestinationInfo destination={data.product_payment_destination} />
        )}
      </div>
    );
  }

  return (
    <div className="p-4">
      <h3 className="font-semibold mb-2">Variant Payment Destinations</h3>
      <ul className="space-y-6">
        {data.variant_payment_destinations.map(variant => (
          <li key={variant.variant_id} className="border-b pb-4">
            <p className="font-medium mb-2">Variant ID: {variant.variant_id}</p>
            {variant.variant_payment_destination && (
              <>
                <PaymentDestinationInfo destination={variant.variant_payment_destination} />
                <p className="mt-2 text-sm text-gray-600">
                  Source:{' '}
                  {variant.is_variant_payment_destination_at_variant_level
                    ? 'Variant Level'
                    : variant.is_variant_payment_destination_at_product_level
                    ? 'Product Level'
                    : 'Account Level'}
                </p>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}; 