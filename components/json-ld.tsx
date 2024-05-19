import Script from "next/script";

export default function JsonLd({ jsonLd }: { jsonLd: any }) {
  return (
    <>
      {jsonLd && (
        <Script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </>
  );
}
