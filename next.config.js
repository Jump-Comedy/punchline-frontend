// This file sets a custom webpack configuration to use your Next.js app
// with Sentry.
// https://nextjs.org/docs/api-reference/next.config.js/introduction
// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/
const { withSentryConfig } = require("@sentry/nextjs");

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
  reactStrictMode: false,
  swcMinify: true,
  async redirects() {
    return [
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
        destination: "/store/join/:slug",
        permanent: true,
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
        source: "/underground-comedy-club",
        destination: "/x/underground-comedy-club",
        permanent: true,
      },
      {
        source: "/hecklers",
        destination: "/x/hecklers",
        permanent: true,
      },
      {
        source: "/jondore",
        destination: "/x/jondore",
        permanent: true,
      },
      {
        source: "/nickreynoldson",
        destination: "/x/nickreynoldson",
        permanent: true,
      },
      {
        source: "/nickreynoldson",
        destination: "/x/nickreynoldson",
        permanent: true,
      },
      {
        source: "/garrettjamieson",
        destination: "/x/garrettjamieson",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;

module.exports = withSentryConfig(
  module.exports,
  { silent: true },
  { autoInstrumentServerFunctions: false },
  { hideSourcemaps: true },
);
