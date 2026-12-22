/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['api.openrouter.ai', 'cdn.huggingface.co'],
  },
};

module.exports = nextConfig;