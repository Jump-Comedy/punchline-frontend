import React from 'react';
import type { PaymentDestination } from '@models/models';

type Props = {
  destination: PaymentDestination;
};

export const PaymentDestinationInfo: React.FC<Props> = ({ destination }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-md">
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="text-gray-600">ID:</div>
        <div>{destination.id}</div>
        
        <div className="text-gray-600">Identifier:</div>
        <div>{destination.identifier}</div>
        
        <div className="text-gray-600">Status:</div>
        <div>{destination.enabled ? 'Enabled' : 'Disabled'}</div>
        
        {destination.name && (
          <>
            <div className="text-gray-600">Name:</div>
            <div>{destination.name}</div>
          </>
        )}
      </div>
    </div>
  );
}; 