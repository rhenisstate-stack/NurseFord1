import type { Metadata } from "next";
import HomePage from "@/app/(web)/pages/home/home";
import JsonLd, {
  buildFaqPageSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/components/seo/JsonLd";
import { APP_NAME } from "@/lib/config/config";
import { ALL_FAQS } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: `${APP_NAME} | NCLEX-RN & NCLEX-PN Exam Prep, NGN Q-Bank & CAT`,
  description:
    "All-in-one NCLEX-RN and NCLEX-PN exam preparation featuring Next Generation NCLEX (NGN) Q-Banks, CAT simulators, detailed clinical rationales, and readiness predictors.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePageRoot() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationSchema(),
          buildWebsiteSchema(),
          buildFaqPageSchema(ALL_FAQS),
        ]}
      />
      <HomePage />
    </>
  );
}
