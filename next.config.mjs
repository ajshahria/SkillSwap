// Vercel previews have no database on purpose, so an unreviewed branch can never touch real
// accounts. They still build, and show the public pages signed out with data from the live API.
// Only previews get these values: production has to fail if its own settings are missing.
const previewEnv = process.env.VERCEL_ENV === "preview" && !process.env.MONGO_URI ? {
  MONGO_URI: "mongodb://127.0.0.1:27017/?serverSelectionTimeoutMS=2000",
  BETTER_AUTH_SECRET: "previews-have-no-accounts-to-protect-000",
  BETTER_AUTH_URL: `https://${process.env.VERCEL_URL}`,
  NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || "https://skillswap-server-eight.vercel.app",
} : {};

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: previewEnv,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
        port: '',
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
