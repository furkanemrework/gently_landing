export default {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/gently/demo-letter', destination: '/demo', permanent: true },
      { source: '/gently/trends', destination: '/trends', permanent: true },
    ];
  },
};
