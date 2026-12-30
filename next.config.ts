import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/projects/docx-chatbot", destination: "/projects/rag-platform", permanent: true },
      { source: "/projects/hr-assistant", destination: "/projects/rag-platform", permanent: true },
      { source: "/projects/kartz", destination: "/projects/checkout", permanent: true },
      { source: "/projects/streax", destination: "/projects/habit-tracker", permanent: true },
    ];
  },
};

export default nextConfig;
