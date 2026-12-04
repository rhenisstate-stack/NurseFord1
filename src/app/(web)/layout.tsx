import Navbar from '@/app/(web)/includes/navbar';
import Footer from '@/app/(web)/includes/footer';
import type { Metadata } from 'next';
import ScrollToTopButton from '@/components/common/ScrollToTopButton';
import Whastapp from '@/app/(web)/includes/partials/Whastapp';
import Tawkto from '@/app/(web)/includes/partials/Tawkto';
import { APP_DESCRIPTION, APP_NAME, SEO } from '@/lib/config/config';
import '@/styles/web/theme.css';

const resolvedSiteUrl = /^https?:\/\//i.test((SEO.siteUrl || '').trim())
  ? SEO.siteUrl.trim().replace(/\/+$/, '')
  : `https://${(SEO.siteUrl || 'nurseford.com').trim().replace(/\/+$/, '')}`;

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl),
  title: {
    default: `${APP_NAME} | Affordable NCLEX-RN & NCLEX-PN Exam Prep & Q-Bank`,
    template: `%s | ${APP_NAME}`,
  },
  description:
    "All-in-one NCLEX-RN and NCLEX-PN exam preparation featuring Next-Gen NGN Q-Banks, CAT simulators, readiness assessments, and SurePASS study tools.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: APP_NAME,
    title: `${APP_NAME} | NCLEX-RN & NCLEX-PN Exam Prep & Q-Bank`,
    description:
      "All-in-one NCLEX-RN and NCLEX-PN exam preparation featuring NGN Q-Banks, CAT simulators, and readiness assessments.",
    url: '/',
    images: [
      {
        url: '/logo/logo.png',
        width: 512,
        height: 512,
        alt: APP_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: `${APP_NAME} | NCLEX-RN & NCLEX-PN Exam Prep & Q-Bank`,
    description:
      "All-in-one NCLEX-RN and NCLEX-PN exam preparation featuring NGN Q-Banks, CAT simulators, and readiness assessments.",
    images: ['/logo/logo.png'],
  },
  icons: {
    icon: [
      { url: '/logo/nurseford-icon.svg?v=nf3', type: 'image/svg+xml' },
      { url: '/logo/logo.png?v=nf3', type: 'image/png' },
    ],
    shortcut: '/logo/nurseford-icon.svg?v=nf3',
    apple: '/apple-touch-icon.png?v=nf3',
  },
};

export default function WebLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="nurseford-web flex min-h-screen flex-col"
    >
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
      <ScrollToTopButton />
      <Whastapp />
      <Tawkto />
    </div>
  );
}
