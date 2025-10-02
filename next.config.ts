import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 
    allowedDevOrigins: ["http://192.168.0.10:3000", 'http://192.168.0.6:3000'],
     output: "standalone",    
    eslint: { ignoreDuringBuilds: true },
    typescript: { ignoreBuildErrors: true }, 

};

export default nextConfig;

