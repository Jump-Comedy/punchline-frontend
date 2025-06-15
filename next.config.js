// This file sets a custom webpack configuration to use your Next.js app
// with Sentry.
// https://nextjs.org/docs/api-reference/next.config.js/introduction
// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/
const { withSentryConfig } = require("@sentry/nextjs");
const createNextIntlPlugin = require("next-intl/plugin");
const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  reactStrictMode: true,
  swcMinify: true,
  async redirects() {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/store/slugs/legacy`,
    );
    const slugs = (await response.json()).data;
    const slug_redirects = slugs.map((s) => ({
      source: `/${s}`,
      destination: `/x/${s}`,
      permanent: true,
    }));
    const core_redirects = [
      {
        source: "/store/events/list",
        destination: "/",
        permanent: true,
      },
      {
        source: "/admin",
        destination: "/admin/dashboard",
        permanent: true,
      },
      {
        source: "/signup",
        destination: "/store/signup",
        permanent: true,
      },
      {
        source: "/login",
        destination: "/store/login",
        permanent: true,
      },
      {
        source: "/comedians",
        destination: "/store/comedians",
        permanent: true,
      },
      {
        source: "/privacy/data-deletion-instructions",
        destination: "/store/privacy/data-deletion-instructions",
        permanent: true,
      },
      {
        source: "/clubs",
        destination: "/store/clubs",
        permanent: true,
      },
      {
        source: "/cities",
        destination: "/store/cities",
        permanent: true,
      },
      {
        source: "/gift-cards",
        destination: "/store/gift-cards",
        permanent: true,
      },
      {
        source: "/unsubscribe",
        destination: "/store/unsubscribe",
        permanent: true,
      },
      {
        source: "/survey/snowed-in",
        destination: "/store/snowed-in",
        permanent: true,
      },
      {
        source: "/surveys/:surveyId",
        destination: "/store/surveys/:surveyId",
        permanent: true,
      },
      {
        source: "/join/:slug",
        destination: `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/join/:slug`,
        permanent: false,
      },
      {
        source: "/store/join/:slug",
        destination: `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/join/:slug`,
        permanent: false,
      },
      {
        source: "/about",
        destination: "/store/about",
        permanent: true,
      },
      {
        source: "/features",
        destination: "/store/features",
        permanent: true,
      },
      {
        source: "/play/:contestId",
        destination: "/store/play/:contestId",
        permanent: true,
      },
      {
        source: "/",
        destination: "https://tix.jumpcomedy.com/b/Underground",
        has: [
          {
            type: 'host',
            value: 'tickets.ugcomedy.com'
          }
        ]
      }
    ];
    return slug_redirects.concat(core_redirects);
  },
};

module.exports = withNextIntl(nextConfig);

module.exports = withSentryConfig(
  module.exports,
  { silent: true },
  { autoInstrumentServerFunctions: false },
  { hideSourcemaps: true },
);
