/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['with-optional-peer'],
  turbopack: {
    resolveAlias: {
      foo: './empty.js',
    },
  },
}
export default nextConfig



