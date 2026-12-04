module.exports = {
  async redirects() {
    return [
      {
        source: "/faq-1",
        destination: "/faq",
        permanent: true,
      },
      {
        source: "/services-1",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};
