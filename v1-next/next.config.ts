import type {NextConfig} from 'next';

const siteBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH || '/legal-case';
if (!/^\/legal-case(?:\/[a-z0-9-]+)*$/.test(siteBasePath)) {
  throw new Error('NEXT_PUBLIC_SITE_BASE_PATH must stay under the GitHub Pages /legal-case path.');
}

const nextConfig: NextConfig = {
  output: 'export',
  basePath: siteBasePath,
  trailingSlash: true,
};

export default nextConfig;
