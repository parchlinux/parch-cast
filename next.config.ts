import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "**",
      },
    ],
  },
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  turbopack: {
    rules: {
      "*.mdx": {
        loaders: [
          {
            loader: "@next/mdx/mdx-js-loader.js",
            options: {
              providerImportSource: "next-mdx-import-source-file",
            },
          },
        ],
        as: "*.tsx",
      },
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
