import type { Metadata } from "next";
import { BannerPage } from "@/components/banner-page.tsx";
import { Layout } from "@/components/layout.tsx";

export const metadata: Metadata = {
  title: "Banner",
  robots: { index: false, follow: false },
};

export default function BannerRoute() {
  return (
    <Layout>
      <BannerPage />
    </Layout>
  );
}
