"use client"
import { PageNameNew } from "@components/page-name-new";
import { PaymentDestinationDisplay } from "@components/PaymentDestinationDisplay";
import { PaymentDestinationInfo } from "@components/PaymentDestinationInfo";
import { useErrorHandler } from "@hooks/error-handler";
import useProduct from "@hooks/product";
import { UpdatePaymentDestinationRequest, useGetProductPaymentDestinationsQuery, useUpdatePaymentDestinationMutation } from "@store/adsSlice";

export default function Page({params}: any) {

  const {product} = useProduct(params.productId)
  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <><div>
      <PageNameNew title={"Payout Destinations"} />
    </div>
    <PaymentDestinationDisplay productId={params.productId}/>
    </>

    


  );
}
