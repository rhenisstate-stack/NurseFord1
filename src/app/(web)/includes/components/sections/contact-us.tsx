"use client";

import ContactForm from "./contact-form";
import BrandText from "../BrandText";
import { PhoneCall, Mail, Headphones, Clock } from "lucide-react";

const contactMethods = [
  {
    icon: PhoneCall,
    iconBg: "bg-[#f3e8ff] text-[#7c3aed]",
    title: "Call Direct Support",
    subtitle: "Speak with an advisor",
    details: [
      { type: "tel" as const, value: "+1 (870) 259-6083", href: "tel:+18702596083" },
    ],
  },
  {
    icon: Mail,
    iconBg: "bg-[#e0f2fe] text-[#0284c7]",
    title: "Email Support Desk",
    subtitle: "Fast response within 24h",
    details: [
      { type: "mailto" as const, value: "support@nurseford.com", href: "mailto:support@nurseford.com" },
    ],
  },
  {
    icon: Clock,
    iconBg: "bg-[#ede9fe] text-[#6d28d9]",
    title: "Operating Hours",
    subtitle: "Dedicated NCLEX support",
    details: [
      { type: "text" as const, value: "Mon – Sat: 8:00 AM – 8:00 PM EST" },
    ],
  },
];

export default function ContactUs() {
  return (
    <section id="contact" className="py-14 sm:py-18 bg-[#f6f3ff] dark:bg-[#240c4f] transition-colors">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e0f2fe] dark:bg-[#2bb5ea]/15 text-[#0284c7] dark:text-[#38bdf8] text-xs font-bold tracking-wider uppercase mb-3">
            <Headphones className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#2e1065] dark:text-white tracking-tight leading-tight">
            We Are Here to Support You
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-purple-100/80 leading-relaxed">
            <BrandText text="Have questions about our NCLEX-RN® or NCLEX-PN® Q-Banks, CAT simulators, or SurePASS plans? Reach out to our support team." />
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-5xl mx-auto mb-8">
          {contactMethods.map((method) => {
            const Icon = method.icon;
            return (
              <article
                key={method.title}
                className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <span
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-full ${method.iconBg} shrink-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#2e1065] dark:text-white leading-tight">
                        {method.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-purple-200">
                        {method.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 mt-2">
                    {method.details.map((detail, i) => (
                      <li key={i}>
                        {"href" in detail && detail.href ? (
                          <a
                            href={detail.href}
                            className="text-xs sm:text-sm font-bold text-[#7c3aed] dark:text-[#c084fc] hover:underline transition-colors break-words"
                          >
                            {detail.value}
                          </a>
                        ) : (
                          <span className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 font-medium">
                            {detail.value}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
