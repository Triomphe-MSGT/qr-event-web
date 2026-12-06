/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  // Les téléphones Android doivent recevoir le bon type pour proposer l'installation.
  async headers() {
    return [
      {
        source: "/download/:file*.apk",
        headers: [
          { key: "Content-Type", value: "application/vnd.android.package-archive" },
          { key: "Content-Disposition", value: 'attachment; filename="QR-Event.apk"' },
        ],
      },
    ];
  },
};

export default nextConfig;
