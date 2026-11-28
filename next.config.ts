import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: process.env.NODE_ENV === "development"
    ? [
        "127.0.0.1",
        "localhost",
        ...(process.env.REPLIT_DEV_DOMAIN ? [process.env.REPLIT_DEV_DOMAIN] : []),
      ]
    : undefined,
};

export default nextConfig;
