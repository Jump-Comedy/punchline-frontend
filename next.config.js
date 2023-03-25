// This file sets a custom webpack configuration to use your Next.js app
// with Sentry.
// https://nextjs.org/docs/api-reference/next.config.js/introduction
// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/
const { withSentryConfig } = require('@sentry/nextjs');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      }
    ],
    unoptimized: true
  },
  reactStrictMode: process.env.NODE_ENV === 'production',
  swcMinify: true,
  async redirects() {
    return [
      {
        source: '/store/events/list',
        destination: '/',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig

module.exports = withSentryConfig(
    module.exports,
    {silent: true},
    {autoInstrumentServerFunctions: false},
    {hideSourcemaps: true},
);
