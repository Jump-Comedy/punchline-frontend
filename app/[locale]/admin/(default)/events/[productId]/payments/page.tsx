"use client"
import { PageNameNew } from "@components/page-name-new";
import { PaymentDestinationDisplay } from "@components/PaymentDestinationDisplay";
import { PaymentDestinationInfo } from "@components/PaymentDestinationInfo";
import useProduct from "@hooks/product";
import { useGetProductPaymentDestinationsQuery } from "@store/adsSlice";

export default function Page({params}: any) {

  const {product} = useProduct(params.productId)
  const { data: payment_destinations } = useGetProductPaymentDestinationsQuery(params.productId);
  
  if (!payment_destinations || !product) {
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
