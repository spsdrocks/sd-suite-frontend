import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    agentRules: false,
    // Small self-contained server for the Docker image
    output: "standalone",
    cacheComponents: true,
    partialPrefetching: true,
};

export default nextConfig;
