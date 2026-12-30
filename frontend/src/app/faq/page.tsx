"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { faqs } from "@/data/faqs";

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({
    "0-0": true,
    "1-0": true,
  });

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="pt-header pb-24">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        {/* Breadcrumb */}
        <div className="text-[10px] uppercase tracking-[0.25em] text-[var(--navy)]/60 mb-6">
          <Link href="/" className="hover:text-[var(--gold)]">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--navy)]">Care Guide & FAQs</span>
        </div>

        <div className="mb-12 border-b border-[var(--border)] pb-8 text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--gold-text)] font-semibold block mb-2">
            Heritage & Knowledge
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[var(--navy)] mb-4">
            Care Guide & Frequently Asked Questions
          </h1>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            Everything you need to know about caring for your Kanchipuram heirlooms, verifying Silk Mark authenticity, and bespoke concierge services.
          </p>
        </div>

        <nav aria-label="FAQ topics" className="mb-10 flex flex-wrap justify-center gap-2">
          {faqs.map((group, i) => (
            <a key={group.category} href={`#faq-${i}`} className="flex min-h-11 items-center rounded-full border border-[var(--border-warm)] bg-white px-4 text-xs text-[var(--navy)]">{group.category}</a>
          ))}
        </nav>

        {/* FAQ Groups */}
        <div className="space-y-12">
          {faqs.map((group, groupIdx) => (
            <div key={group.category} id={`faq-${groupIdx}`} className="scroll-mt-36 space-y-4">
              <h2 className="font-serif text-2xl text-[var(--navy)] border-b border-[var(--gold)]/30 pb-2">
                {group.category}
              </h2>

              <div className="space-y-3">
                {group.questions.map((faq, faqIdx) => {
                  const itemKey = `${groupIdx}-${faqIdx}`;
                  const isOpen = !!openItems[itemKey];

                  return (
                    <div
                      key={faq.q}
                      className="bg-[var(--ivory)] rounded border border-[var(--border-warm)] overflow-hidden transition-shadow shadow-xs hover:shadow-sm"
                    >
                      <button
                        onClick={() => toggleItem(itemKey)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${itemKey}`}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-medium text-[var(--navy)] text-base"
                      >
                        <span className="font-serif text-xl">{faq.q}</span>
                        <span aria-hidden="true" className={`w-6 h-6 rounded-full bg-[var(--cream)] flex items-center justify-center text-base text-[var(--gold-text)] transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180" : ""}`}>
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            id={`faq-answer-${itemKey}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="px-6 pb-6 text-sm text-[var(--text-body)]/85 leading-relaxed border-t border-[var(--cream)]"
                          >
                            <p className="pt-4 max-w-[75ch] text-base">{faq.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Concierge Help Box */}
        <div className="mt-16 p-8 rounded-xl bg-[var(--navy)] text-white text-center">
          <h3 className="font-serif text-2xl mb-2 text-[#FAF7F0]">
            Have a Specific Question About a Weave?
          </h3>
          <p className="text-sm text-white/70 max-w-lg mx-auto mb-6">
            Our master drapers and silk curators in Kanchipuram are always available to assist with draping advice, wedding color matching, and custom queries.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#D4AF37] text-[#08153A] font-bold text-xs uppercase tracking-widest rounded hover:bg-white transition-colors"
            >
              WhatsApp Concierge
            </a>
            <Link
              href="/contact"
              className="px-6 py-3 border border-white/20 text-white font-medium text-xs uppercase tracking-widest rounded hover:bg-white/10 transition-colors"
            >
              Showroom Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
