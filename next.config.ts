import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  redirects: async () => [{ source: '/', destination: '/landing-page/bim-modeling-2d-drawings', permanent: false }],
};

export default config;
