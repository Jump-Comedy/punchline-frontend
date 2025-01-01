import React from 'react';
import { useGetProductPaymentDestinationsQuery, VariantPaymentDestination } from '../store/adsSlice';
import { PaymentDestinationInfo } from '@components/PaymentDestinationInfo';
import useProduct from '@hooks/product';
import TableWrapper from './tables/table-wrapper';
import TableColumn from './tables/table-column';


type Props = {
  productId: string;
};

const getPaymentDestinationSource = (
  variant_payment_destination: VariantPaymentDestination
): 'variant' | 'product' | 'account' | 'none' => {
  if (variant_payment_destination.is_variant_payment_destination_at_variant_level) {
    return 'variant';
  }
  if (variant_payment_destination.is_variant_payment_destination_at_product_level) {
    return 'product';
  }
  if (variant_payment_destination.is_variant_payment_destination_at_account_level) {
    return 'account';
  }
  return 'none';
};

export const PaymentDestinationDisplay: React.FC<Props> = ({ productId }) => {
  const { data: product_payment_destinations, isLoading, error } = useGetProductPaymentDestinationsQuery(productId);
  const {product} = useProduct(productId);

  if (!product_payment_destinations) return <div>Loading...</div>;

  return (
    <div className="mt-8 space-y-4">
      <div className="flex justify-end">
        <button 
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Set Payment Destination At Product Level
        </button>
      </div>

      <TableWrapper>
        <thead className="bg-gray-50">
          <tr className="border-b border-gray-200">
            <TableColumn heading={true}>Variant ID</TableColumn>
            <TableColumn heading={true}>Payment Destination ID</TableColumn>
            <TableColumn heading={true}>Derived From</TableColumn>
            <TableColumn heading={true}>Change</TableColumn>
            <TableColumn heading={true}>Actions</TableColumn>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {product_payment_destinations.variant_payment_destinations.map((variant_payment_destination) => {
            const derivedFrom = getPaymentDestinationSource(variant_payment_destination);

            return (
              <tr key={variant_payment_destination.variant_id}>
                <TableColumn>{variant_payment_destination.variant_id}</TableColumn>
                <TableColumn>{variant_payment_destination.variant_payment_destination?.id}</TableColumn>
                <TableColumn>{derivedFrom}</TableColumn>
                <TableColumn>
                  <button 
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded hover:bg-gray-200"
                  >
                    Change
                  </button>
                </TableColumn>
                <TableColumn>
                  {derivedFrom === 'variant' && (
                    <button 
                      className="bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200"
                    >
                      Remove
                    </button>
                  )}
                </TableColumn>
              </tr>
            );
          })}
        </tbody>
      </TableWrapper>
    </div>
  );
}; 