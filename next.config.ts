import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ผลงานย้ายมาอยู่หน้าแรกแล้ว ลิงก์เดิมยังใช้ได้
  redirects: async () => [{ source: "/projects", destination: "/#projects", permanent: false }],
};

export default nextConfig;
