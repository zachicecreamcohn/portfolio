/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // `domains` is deprecated in favour of `remotePatterns`.
    remotePatterns: [
      { protocol: "https", hostname: "imagedelivery.net" },
      {
        protocol: "https",
        hostname: "zachcohn.sfo3.digitaloceanspaces.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/resume/lighting-and-video",
        destination:
          "https://docs.google.com/document/d/1eN_pMOG4Rz2iXEkLVxvSXaXTNk_DsOvEr194x6ckBiA/edit?tab=t.0",
        permanent: false,
      },
      /* The PDF CV was replaced by the /cv page. */
      {
        source: "/resume/lighting-projections.pdf",
        destination: "/cv",
        permanent: true,
      },
      /* The /dev section was removed; this was its one surviving page. */
      {
        source: "/dev/love-note-printer",
        destination: "/design/love-note-printer",
        permanent: true,
      },
      {
        source: "/dev",
        destination: "/design",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
