"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import { submitSupportIssue } from "@/lib/services/auth/supportService";
import { useCurrentSystemUser } from "@/lib/hooks/users/account/current/useCurrentSystemUser";

interface FormData {
  name: string;
  email: string;
  phoneCode: string;
  phoneNumber: string;
  subject: string;
  message: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phoneCode: "+1",
  phoneNumber: "",
  subject: "",
  message: "",
};

const countryCodes = [
  { code: "+1", label: "US (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+254", label: "KE (+254)" },
  { code: "+91", label: "IN (+91)" },
  { code: "+61", label: "AU (+61)" },
  { code: "+234", label: "NG (+234)" },
  { code: "+27", label: "ZA (+27)" },
  { code: "+971", label: "AE (+971)" },
  { code: "+1", label: "CA (+1)" },
];

const SUBJECT_TITLES: Record<string, string> = {
  "request-study-materials": "Request Study Materials",
  "help-difficult-topics": "Help with Difficult Topics",
  "extended-access": "Extended Access to Practice Questions",
  "mock-exam-feedback": "Mock Exam Feedback",
  "study-recommendations": "Study Resource Recommendations",
  "login-issues": "Account Login Issues",
  "bug-report": "Website/App Bug Report",
  "feature-request": "Feature Request",
  "more-practice-questions": "More Content Request on Practice Questions",
  "case-studies": "Case Studies/Clinical Scenarios",
  "custom-study-plan": "Custom Study Plan",
  "payment-issue": "Payment/Subscription Issue",
  "refund-request": "Refund Request",
  "upgrade-plan": "Upgrade/Downgrade Plan",
};

const inputBase =
  "w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-[#f8f6ff] dark:bg-[#1e0b42] px-4 py-3 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 dark:placeholder:text-purple-300/45 outline-none transition-all focus:bg-white dark:focus:bg-[#240d4f] focus:border-[#7c3aed] dark:focus:border-[#c084fc] focus:ring-3 focus:ring-[#7c3aed]/15";

const labelBase =
  "block text-[11px] font-bold tracking-wider uppercase text-[#2e1065]/75 dark:text-purple-200/80 mb-1.5";

export default function ContactForm() {
  const { user } = useCurrentSystemUser();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailRef = useRef(formData.email);
  const phoneRef = useRef(formData.phoneNumber);
  emailRef.current = formData.email;
  phoneRef.current = formData.phoneNumber;

  useEffect(() => {
    if (!user) return;
    setFormData((prev) => ({
      ...prev,
      email: !emailRef.current && user.email ? user.email : prev.email,
      phoneNumber:
        !phoneRef.current && user.phoneNumber ? user.phoneNumber : prev.phoneNumber,
    }));
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    if (error) setError("");
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError("");

    const trimmedMessage = formData.message.trim();
    if (trimmedMessage.length < 10) {
      setError("Please enter at least 10 characters in your message.");
      return;
    }

    const rawDigits = formData.phoneNumber.trim().replace(/[\s()-]/g, "");
    const formattedPhone = rawDigits
      ? rawDigits.startsWith("+")
        ? rawDigits
        : `${formData.phoneCode}${rawDigits}`
      : "";

    setIsSubmitting(true);
    try {
      const response = await submitSupportIssue({
        userGuidId: user?.guidId,
        userName: formData.name.trim() || undefined,
        email: formData.email.trim(),
        phone: formattedPhone,
        category: formData.subject,
        title: SUBJECT_TITLES[formData.subject] || formData.subject,
        message: trimmedMessage,
      });

      if (response.error) {
        setError(response.error);
        return;
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send your message right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-purple-100 dark:border-white/15 bg-white dark:bg-[#2d1261] shadow-xl shadow-purple-900/5 dark:shadow-black/30">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#2bb5ea]" />
        <div className="p-8 sm:p-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ecfdf5] dark:bg-emerald-500/20 text-[#059669] dark:text-emerald-300 shadow-xs">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight mb-2">
            Message Sent!
          </h3>
          <p className="text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed max-w-md mx-auto">
            Thank you for reaching out to NurseFord support. Our nursing advisor
            team will respond to{" "}
            <span className="font-semibold text-[#7c3aed] dark:text-[#c084fc]">
              {formData.email || "your inbox"}
            </span>{" "}
            within 24 hours.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setError("");
              setFormData(initialFormData);
            }}
            className="mt-6 inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] hover:from-[#6d28d9] hover:to-[#5b21b6] shadow-md shadow-[#7c3aed]/25 transition-all duration-200 active:scale-[0.98] cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send Another Message</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-2xl border border-purple-100 dark:border-white/15 bg-white dark:bg-[#2d1261] shadow-xl shadow-purple-900/5 dark:shadow-black/30"
    >
      {/* Top gradient bar matching NurseFord Bento Cards */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#2bb5ea]" />

      <div className="p-6 sm:p-8 lg:p-9 space-y-5">
        {/* Card Header */}
        <div className="flex items-start gap-3.5 pb-4 border-b border-purple-100/80 dark:border-white/10">
          <span className="w-11 h-11 rounded-2xl bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#c084fc] flex items-center justify-center shrink-0 shadow-xs">
            <Mail className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight leading-tight">
              Send Us a Message
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 leading-relaxed mt-1">
              Fill out the form below and our nursing support desk will respond promptly.
            </p>
          </div>
        </div>

        {/* Name + Email Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className={labelBase}>
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              className={inputBase}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className={labelBase}>
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputBase}
            />
          </div>
        </div>

        {/* Phone + Subject Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-phone" className={labelBase}>
              Phone Number
            </label>
            <div className="flex gap-2">
              <select
                name="phoneCode"
                value={formData.phoneCode}
                onChange={handleChange}
                className="shrink-0 w-[108px] rounded-xl border border-purple-200/80 dark:border-white/15 bg-[#f8f6ff] dark:bg-[#1e0b42] px-2.5 py-3 text-sm text-[#2e1065] dark:text-white outline-none transition-all focus:bg-white dark:focus:bg-[#240d4f] focus:border-[#7c3aed] dark:focus:border-[#c084fc] focus:ring-3 focus:ring-[#7c3aed]/15"
              >
                {countryCodes.map((c) => (
                  <option
                    key={c.code + c.label}
                    value={c.code}
                    className="bg-white dark:bg-[#220d4a] text-[#2e1065] dark:text-white"
                  >
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                id="contact-phone"
                name="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Phone number"
                className={inputBase}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className={labelBase}>
              Subject
            </label>
            <select
              id="contact-subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className={inputBase}
            >
              <option value="" disabled className="bg-white dark:bg-[#220d4a]">
                Select a topic…
              </option>
              <optgroup
                label="Exam & Study Materials Support"
                className="bg-white dark:bg-[#220d4a]"
              >
                <option value="request-study-materials">
                  Request Study Materials
                </option>
                <option value="help-difficult-topics">
                  Help with Difficult Topics
                </option>
                <option value="extended-access">
                  Extended Access to Practice Questions
                </option>
                <option value="mock-exam-feedback">
                  Mock Exam Feedback
                </option>
                <option value="study-recommendations">
                  Study Resource Recommendations
                </option>
              </optgroup>
              <optgroup
                label="Technical Support"
                className="bg-white dark:bg-[#220d4a]"
              >
                <option value="login-issues">Account Login Issues</option>
                <option value="bug-report">Website/App Bug Report</option>
                <option value="feature-request">Feature Request</option>
              </optgroup>
              <optgroup
                label="Content Requests"
                className="bg-white dark:bg-[#220d4a]"
              >
                <option value="more-practice-questions">
                  More Content Request on Practice Questions
                </option>
                <option value="case-studies">
                  Case Studies/Clinical Scenarios
                </option>
                <option value="custom-study-plan">Custom Study Plan</option>
              </optgroup>
              <optgroup
                label="Billing & Subscriptions"
                className="bg-white dark:bg-[#220d4a]"
              >
                <option value="payment-issue">
                  Payment/Subscription Issue
                </option>
                <option value="refund-request">Refund Request</option>
                <option value="upgrade-plan">Upgrade/Downgrade Plan</option>
              </optgroup>
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="contact-message" className={labelBase}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us how we can help with your NCLEX prep…"
            className={`${inputBase} resize-y min-h-[115px]`}
          />
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50 dark:bg-rose-500/15 px-4 py-3 text-xs sm:text-sm text-rose-700 dark:text-rose-200"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] hover:from-[#6d28d9] hover:to-[#5b21b6] disabled:opacity-65 disabled:cursor-not-allowed shadow-md shadow-[#7c3aed]/25 transition-all duration-200 active:scale-[0.99] cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400 dark:text-purple-200/65 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#2bb5ea]" />
          <span>
            Responses typically delivered within 24 hours by nursing advisors
          </span>
        </div>
      </div>
    </form>
  );
}
