"use client";

import { useState, useCallback } from "react";
import BrandText from "./BrandText";
import { FAQ_CATEGORIES } from "@/lib/data/faqs";
import { HelpCircle, ChevronDown, Sparkles } from "lucide-react";

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>("0-0");

  const toggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  const displayedCategories = FAQ_CATEGORIES.filter((group) => {
    if (activeCategory === "all") return true;
    return group.category.toLowerCase().includes(activeCategory.toLowerCase());
  });

  return (
    <section id="faq" className="py-14 sm:py-18 bg-white dark:bg-[#1a083b] transition-colors">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/20 text-[#7c3aed] dark:text-[#d8b4fe] text-xs font-bold tracking-wider uppercase mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#2e1065] dark:text-white tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-purple-100/80 leading-relaxed">
            Everything you need to know about our NCLEX-RN® and NCLEX-PN® Q-Banks, CAT simulators, and SurePASS plans.
          </p>

          <div className="flex items-center justify-center gap-2 flex-wrap mt-6">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeCategory === "all"
                  ? "bg-[#2e1065] dark:bg-[#7c3aed] text-white shadow-sm"
                  : "bg-[#f6f3ff] dark:bg-white/10 text-slate-600 dark:text-purple-200 hover:bg-purple-100 dark:hover:bg-white/20"
              }`}
            >
              All Questions
            </button>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.category}
                type="button"
                onClick={() => setActiveCategory(cat.category)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.category
                    ? "bg-[#7c3aed] text-white shadow-sm"
                    : "bg-[#f6f3ff] dark:bg-white/10 text-slate-600 dark:text-purple-200 hover:bg-purple-100 dark:hover:bg-white/20"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {displayedCategories.map((group, groupIndex) => (
            <div
              key={group.category}
              className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] overflow-hidden shadow-xs"
            >
              <div className="px-5 sm:px-6 py-4 bg-[#f6f3ff] dark:bg-white/[0.04] border-b border-purple-100 dark:border-white/10 flex items-center justify-between">
                <h3 className="text-base font-bold text-[#2e1065] dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#7c3aed] dark:text-[#c084fc]" />
                  <span>{group.category}</span>
                </h3>
                <span className="text-xs font-semibold text-slate-500 dark:text-purple-200">
                  {group.items.length} items
                </span>
              </div>

              <div className="divide-y divide-purple-50 dark:divide-white/10">
                {group.items.map((faq, itemIndex) => {
                  const id = `${groupIndex}-${itemIndex}`;
                  const isOpen = openId === id;
                  const panelId = `faq-panel-${id}`;
                  const buttonId = `faq-button-${id}`;

                  return (
                    <div
                      key={faq.question}
                      className={isOpen ? "bg-[#f6f3ff]/70 dark:bg-white/[0.04]" : ""}
                    >
                      <h4>
                        <button
                          id={buttonId}
                          type="button"
                          className="flex items-center justify-between w-full text-left px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white hover:text-[#7c3aed] dark:hover:text-[#c084fc] transition-colors cursor-pointer"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggle(id)}
                        >
                          <span className="pr-3 leading-snug">
                            <BrandText text={faq.question} />
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#7c3aed] dark:text-[#c084fc]" : ""
                            }`}
                          />
                        </button>
                      </h4>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        hidden={!isOpen}
                      >
                        <div className="px-5 sm:px-6 pb-4 pt-1 text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed border-l-2 border-[#7c3aed] ml-5 sm:ml-6 mb-2">
                          <BrandText text={faq.answer} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
