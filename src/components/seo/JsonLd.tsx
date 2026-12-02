import { APP_DESCRIPTION, APP_NAME, CONTACT, SEO } from "@/lib/config/config";
import type { FaqItem } from "@/lib/data/faqs";

function resolveBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || SEO.siteUrl || "https://nurseford.com").trim().replace(/\/+$/, "");
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
}

export function buildOrganizationSchema() {
  const baseUrl = resolveBaseUrl();
  const sameAs = [
    CONTACT.FACEBOOK,
    CONTACT.TWITTER,
    CONTACT.INSTAGRAM,
    CONTACT.LINKEDIN,
    CONTACT.YOUTUBE,
    CONTACT.TIKTOK,
  ].filter((url) => Boolean(url && /^https?:\/\//i.test(url)));

  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: APP_NAME,
    description: APP_DESCRIPTION,
    url: baseUrl,
    logo: `${baseUrl}/logo/logo.png`,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebsiteSchema() {
  const baseUrl = resolveBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: APP_NAME,
    url: baseUrl,
    description: APP_DESCRIPTION,
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  const baseUrl = resolveBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? baseUrl : `${baseUrl}${item.path}`,
    })),
  };
}

export function buildFaqPageSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildQuizSchema(
  questions: Array<{
    id: string;
    question: string;
    options: [string, string, string, string];
    correctIndex: number;
    rationale: string;
    subject?: string;
  }>
) {
  const baseUrl = resolveBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: `${APP_NAME} Free Daily NCLEX-RN & NCLEX-PN Sample Questions`,
    description:
      "Practice 4 fresh board-standard NCLEX-RN and NCLEX-PN sample questions daily across a 28-question 7-day cycle with clinical rationales.",
    url: `${baseUrl}/pages/sample-questions`,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    numberOfQuestions: questions.length,
    educationalLevel: "Professional Nursing Licensure Preparation (NCLEX-RN & NCLEX-PN)",
    provider: {
      "@type": "EducationalOrganization",
      name: APP_NAME,
      url: baseUrl,
    },
    hasPart: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      text: q.question,
      learningResourceType: "Practice problem",
      eduQuestionType: "Multiple choice",
      about: q.subject
        ? { "@type": "Thing", name: q.subject }
        : undefined,
      suggestedAnswer: q.options.map((opt, idx) => ({
        "@type": "Answer",
        position: idx + 1,
        text: opt,
        encodingFormat: "text/plain",
        comment: {
          "@type": "Comment",
          text: idx === q.correctIndex ? q.rationale : "Incorrect choice for this clinical scenario.",
        },
      })),
      acceptedAnswer: {
        "@type": "Answer",
        position: q.correctIndex + 1,
        text: q.options[q.correctIndex],
        encodingFormat: "text/plain",
        comment: {
          "@type": "Comment",
          text: q.rationale,
        },
      },
    })),
  };
}

export default function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
