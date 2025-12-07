"use client";;
import { use } from "react";
import { useGetGiftCardsByOrderIdQuery } from "@store/adsSlice";
import CardImage from "@components/card-image";
import Image from "next/image";
import { isMobile } from "react-device-detect";
import CopyToClipboard from "@components/copy-to-clipboard";
import { FaCopy } from "react-icons/fa6";
import SendGiftCard from "@components/send-gift-card";
import { PageNameNew } from "@components/page-name-new";
import { formatDate } from "@jumpcomedy/utils";
import { useDocumentTitle } from "usehooks-ts";

export default function Page(props: any) {
  const params = use(props.params);
  useDocumentTitle("Manage Gift Cards");
  const { data: purchased_gift_cards, refetch } = useGetGiftCardsByOrderIdQuery(
    params.orderId,
  );
  if (!purchased_gift_cards) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Manage Gift Cards"} />
      {purchased_gift_cards.length === 0 && <div>No gift cards found.</div>}
      {purchased_gift_cards.length !== 0 && (
        <div className={"flex flex-col gap-y-4"}>
          <p>
            Welcome {purchased_gift_cards[0].customer_name} - on this page you
            can manage the gift cards you have purchased as part of Order #
            {purchased_gift_cards[0].order_display_id} on{" "}
            {formatDate(purchased_gift_cards[0].order_created_at)}
          </p>
          <div className={"flex flex-wrap gap-4"}>
            {purchased_gift_cards.map((p) => (
              <div key={p.id}>
                <CardImage
                  actions={
                    p.email ? undefined : (
                      <SendGiftCard
                        giftCardId={p.id}
                        onSend={() => refetch()}
                      />
                    )
                  }
                  image={
                    <Image
                      alt={p.product_title}
                      src={p.product_thumbnail}
                      width={0}
                      height={0}
                      sizes="100vw"
                      style={{
                        maxHeight: isMobile ? "75px" : "125px",
                        width: "auto",
                        height: "auto",
                      }}
                    />
                  }
                  title={p.product_title}
                >
                  <div className={"flex gap-x-2"}>
                    <div className={""}>{p.code}</div>
                    <CopyToClipboard text={p.code}>
                      <FaCopy />
                    </CopyToClipboard>
                  </div>
                  {p.email && <div>Sent to {p.email}</div>}
                </CardImage>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
