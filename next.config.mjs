/** @type {import('next').NextConfig} */
const nextConfig = {};

if (
  typeof localStorage !== "undefined" &&
  typeof localStorage.getItem !== "function"
) {
  // Node 25+ introduces a global localStorage that is not a full Storage implementation
  // This breaks libraries that check for localStorage existence.
  // We delete it so they fall back to other mechanisms.
  delete global.localStorage;
}

export default nextConfig;
