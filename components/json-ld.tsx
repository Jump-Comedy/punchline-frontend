import Script from "next/script";

export default function JsonLd({ jsonLd }: { jsonLd: any }) {
  return (
    <>
      {jsonLd && (
        <Script
          id={"json-ld-data"}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </>
  );
}
