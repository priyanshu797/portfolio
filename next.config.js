const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Silence the "multiple lockfiles" warning on Vercel
  outputFileTracingRoot: path.join(__dirname),
};

module.exports = nextConfig;
