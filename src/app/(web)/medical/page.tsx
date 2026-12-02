import type { Metadata } from "next";
import MedicalPrepView from "./MedicalPrepView";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { APP_NAME, SEO } from "@/lib/config/config";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || SEO.siteUrl || "https://nurseford.com")
  .trim()
  .replace(/\/+$/, "");
const pageUrl = `${siteUrl}/medical`;

export const metadata: Metadata = {
  title: "NurseFordMed: USMLE®, COMLEX-USA®, and PANCE/PANRE® Exam Prep",
  description:
    "Explore NurseFordMed Medical Exam Prep Solutions: MD, DO, and PA whiteboard videos, 3,000+ illustrated notes pages, and 3,300+ Q-Bank questions.",
  keywords: [
    "NurseFordMed",
    "USMLE exam prep",
    "COMLEX-USA OMM prep",
    "PANCE PANRE PA prep",
    "medical Q-Bank",
    "clinical vignettes",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: `NurseFordMed Exam Prep Solutions | ${APP_NAME}`,
    description:
      "Built by doctors, trusted by students. Prepare for USMLE®, COMLEX-USA®, and PANCE/PANRE® inside one connected platform.",
    url: pageUrl,
    siteName: APP_NAME,
    type: "website",
    images: [`${siteUrl}/logo/logo.png`],
  },
};

export default function MedicalPage() {
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Medical", path: "/medical" },
  ]);

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd} />
      <MedicalPrepView />
    </main>
  );
}
