import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  devIndicators: false,
  typedRoutes: true,
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
