"use client";

import Link from "next/link";
import { DrawnRule } from "@/components/motion/Reveal";
import { scrollToTop } from "@/components/motion/SmoothScrollProvider";
import TempleLamp from "@/components/motion/TempleLamp";
import TextileLayer from "@/components/motion/TextileLayer";

export default function Footer() {
    return (
        <footer className="bg-[#071333] textile-night textile-live text-[#FAF7F0] border-t border-[#D4AF37]/40 mt-auto z-20">
            <TextileLayer variant="night" />
            <TempleLamp />
            {/* Top gold hairline accent */}
            <DrawnRule className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

            <div className="container mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12 py-16 lg:py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] gap-x-10 gap-y-14 lg:gap-x-20 lg:gap-y-16 items-start">

                    {/* Brand & Showroom (Span 5) */}
                    <div className="sm:col-span-2 lg:col-span-1 space-y-5">
                        <Link href="/" className="inline-block group">
                            <h2 className="font-serif text-3xl sm:text-4xl !text-[#FAF7F0] tracking-wide group-hover:!text-[#E5C158] transition-colors">
                                NCS Santhanam
                            </h2>
                            <span className="block text-xs tracking-[0.35em] uppercase !text-[#E5C158] font-semibold mt-1">
                                Est. 1975 • Kanchipuram
                            </span>
                        </Link>

                        <p className="!text-sm !text-[#E2E8F0] font-light !leading-relaxed max-w-md">
                            Handcrafting pure Kanchipuram silk sarees with certified Silk Mark authenticity, authentic gold zari, and timeless temple motifs.
                        </p>

                        <div className="pt-2 !text-sm !text-[#E2E8F0] space-y-2 font-normal">
                            <p className="!text-sm !leading-relaxed !text-[#E2E8F0]">
                                <span className="!text-[#E5C158] font-semibold">Showroom:</span> 59, Viladadikoil Street, Kancheepuram, Tamil Nadu – 631501
                            </p>
                            <p className="!text-sm !leading-relaxed !text-[#E2E8F0]">
                                <span className="!text-[#E5C158] font-semibold">Hours:</span> Mon – Sat: 10:00 AM – 8:00 PM | Sun: 10:00 AM – 2:00 PM
                            </p>
                            <p className="!text-sm !leading-relaxed !text-[#E2E8F0]">
                                <span className="!text-[#E5C158] font-semibold">Phone:</span>{" "}
                                {/* Placeholder-looking number: the business should confirm it. */}
                                <a href="tel:+919876543210" className="inline-block py-1">+91 98765 43210</a>
                            </p>
                            <p className="!text-sm !leading-relaxed !text-[#E2E8F0] break-words">
                                <span className="!text-[#E5C158] font-semibold">Email:</span>{" "}
                                <a href="mailto:concierge@ncsanthanam.in" className="inline-block py-1">concierge@ncsanthanam.in</a>
                            </p>
                        </div>

                        {/* WhatsApp Concierge link */}
                        <div className="pt-3">
                            <a
                                href="https://wa.me/919876543210"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 px-4 py-2 min-h-11 rounded-full border border-[#D4AF37] text-xs !text-[#FAF7F0] hover:bg-[#D4AF37] hover:!text-[#0B1B4D] transition-colors font-medium shadow-xs"
                            >
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
                                <span>WhatsApp Concierge & Video Shopping</span>
                            </a>
                        </div>
                    </div>

                    {/* Collections (Span 3) */}
                    <div>
                        <h3 className="font-serif text-xl !text-[#FAF7F0] mb-6 tracking-wide flex items-center gap-3">
                            <span>Collections</span>
                            <span className="h-px w-6 bg-[#D4AF37]" />
                        </h3>
                        <ul className="space-y-1 sm:space-y-4 text-sm">
                            <li>
                                <Link href="/wedding" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Wedding Silks
                                </Link>
                            </li>
                            <li>
                                <Link href="/kanchipuram" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Kanchipuram Classics
                                </Link>
                            </li>
                            <li>
                                <Link href="/soft-silk" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Soft Silks
                                </Link>
                            </li>
                            <li>
                                <Link href="/gift-sarees" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Gift Sarees
                                </Link>
                            </li>
                            <li>
                                <Link href="/new" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    New Arrivals
                                </Link>
                            </li>
                            <li>
                                <Link href="/mens-corner" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Men&apos;s Corner & Dhotis
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Client Care & Policies (Span 4) */}
                    <div>
                        <h3 className="font-serif text-xl !text-[#FAF7F0] mb-6 tracking-wide flex items-center gap-3">
                            <span>Client Care</span>
                            <span className="h-px w-6 bg-[#D4AF37]" />
                        </h3>
                        <ul className="space-y-1 sm:space-y-4 text-sm">
                            <li>
                                <Link href="/about" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Our Heritage & Story
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Visit Kanchipuram Showroom
                                </Link>
                            </li>
                            <li>
                                <Link href="/faq" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Care Guide & FAQs
                                </Link>
                            </li>
                            <li>
                                <Link href="/policies/shipping" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Shipping & Delivery Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/policies/returns" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Returns & Exchange Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/policies/privacy" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/policies/terms" className="!text-[#E2E8F0] hover:!text-[#E5C158] transition-colors inline-flex min-h-11 items-center sm:min-h-0">
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Clean Bottom Bar */}
                <div className="mt-10 sm:mt-12 pt-6 border-t border-white/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs !text-[#CBD5E1]">
                    <p className="!text-xs !leading-relaxed !text-[#CBD5E1]">© 2026 NCS Santhanam Silks. Kanchipuram, India.</p>

                    <button
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        className="min-h-11 flex items-center gap-2 !text-[#E5C158] hover:!text-white transition-colors cursor-pointer"
                    >
                        <span className="uppercase tracking-[0.2em] text-[11.5px] font-semibold">Back to Top</span>
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                        >
                            <path d="M12 19V5M5 12l7-7 7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </footer>
    );
}
