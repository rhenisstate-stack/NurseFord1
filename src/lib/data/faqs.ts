export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  category: string;
  tint: string;
  headerBg: string;
  headerText: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: "General Information",
    tint: "teal",
    headerBg: "bg-[#e6faf4]",
    headerText: "text-[#0eb889]",
    items: [
      {
        question: "What is NurseFord?",
        answer:
          "NurseFord is a focused online preparation platform built exclusively for NCLEX-RN® and NCLEX-PN® candidates, featuring Next Generation NCLEX (NGN) Q-Banks, Computer Adaptive Testing (CAT), and Readiness Assessments.",
      },
      {
        question: "Which courses are offered on the platform?",
        answer:
          "We specialize strictly in two tracks: NCLEX-RN® (for Registered Nurse licensure) and NCLEX-PN® (for Practical/Vocational Nurse licensure)—ensuring every question, rationale, and CAT exam is 100% laser-focused on your board exam.",
      },
      {
        question: "What makes this platform different from traditional prep?",
        answer:
          "We combine Pearson VUE-style NGN unfolding case studies, adaptive CAT exams, detailed clinical rationales for every option, and our SurePASS readiness strategy at an affordable price.",
      },
      {
        question: "What is the SurePASS Readiness Predictor?",
        answer:
          "Our Readiness Assessments measure your exam preparedness across NCSBN Client Needs categories. Achieving 4 consecutive 'High' or 'Very High' scores strongly correlates with a 98.98% NCLEX pass rate.",
      },
    ],
  },
  {
    category: "Q-Bank, NGN & CAT Features",
    tint: "sky",
    headerBg: "bg-[#e0f2fe]",
    headerText: "text-[#0284c7]",
    items: [
      {
        question: "Are Next Generation NCLEX (NGN) item types included?",
        answer:
          "Yes. Both NCLEX-RN® and NCLEX-PN® Q-Banks include NGN unfolding case studies, standalone clinical judgment items, SATA, bow-tie, matrix, and drop-down questions.",
      },
      {
        question: "How does Computer Adaptive Testing (CAT) work?",
        answer:
          "Our CAT simulator dynamically adjusts question difficulty based on your running performance and stops once a pass/fail confidence threshold is reached—just like the official NCSBN NCLEX exam.",
      },
      {
        question: "Do all questions include detailed rationales?",
        answer:
          "Yes. Every question includes step-by-step clinical rationales explaining why the correct answer is right and why each distractor is incorrect.",
      },
      {
        question: "Can I filter practice tests by subject or Client Needs?",
        answer:
          "Yes. You can build custom tests by difficulty (Easy, Medium, Hard), status (Unused, Used, Bookmarked), clinical subject (Med-Surg, Pharmacology, Pediatrics, etc.), or Client Needs.",
      },
    ],
  },
  {
    category: "Plans & Access",
    tint: "indigo",
    headerBg: "bg-[#eef2ff]",
    headerText: "text-[#6366f1]",
    items: [
      {
        question: "How do I sign up and start practicing?",
        answer:
          "Click Sign Up in the top navigation bar, choose NCLEX-RN or NCLEX-PN, activate a subscription plan in your dashboard, and begin practicing immediately.",
      },
      {
        question: "Can I try free NCLEX questions before subscribing?",
        answer:
          "Yes! Visit our Free Sample Questions page anytime to test NGN-style NCLEX-RN and NCLEX-PN questions with full clinical rationales.",
      },
      {
        question: "Are NCLEX-RN and NCLEX-PN plans separate?",
        answer:
          "Yes. Each track has dedicated subscription packages tailored to either NCLEX-RN® or NCLEX-PN® question banks, CATs, and readiness tests.",
      },
      {
        question: "Can I cancel or upgrade my plan later?",
        answer:
          "Yes. You can manage or upgrade your subscription anytime from your dashboard without losing your study history or performance analytics.",
      },
    ],
  },
  {
    category: "Technical & Support",
    tint: "rose",
    headerBg: "bg-[#fff1f2]",
    headerText: "text-[#f43f5e]",
    items: [
      {
        question: "Can I study on my phone or tablet?",
        answer:
          "Yes. Our web platform and exam simulator are fully responsive on desktop, tablet, and mobile browsers so you can practice anywhere.",
      },
      {
        question: "What should I do if I forget my password?",
        answer:
          'Use the "Forgot Password?" link on the Login page to securely reset your password via your registered email.',
      },
      {
        question: "How can I reach academic or technical support?",
        answer:
          "You can reach our team through the Contact Us page, by email at support@nurseford.com, or by phone. We respond within 24 hours.",
      },
      {
        question: "Are my test scores and progress saved securely?",
        answer:
          "Absolutely. All exam attempts, readiness scores, and account details are encrypted and synced in real time to your student dashboard.",
      },
    ],
  },
];

export const ALL_FAQS: FaqItem[] = FAQ_CATEGORIES.flatMap((group) => group.items);
