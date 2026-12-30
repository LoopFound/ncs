"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import HeroPortrait from "@/components/home/HeroPortrait";
import { DrawnRule } from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";
import { DESKTOP_MOTION, gsap, MOTION_OK, useGSAP } from "@/components/motion/motion";
import { brandStats } from "@/data/brandStats";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    const scrollTrigger = { trigger: ref.current, start: "top top", end: "+=65%", scrub: 1.2 };
    mm.add(DESKTOP_MOTION, () => {
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger })
        // The gold threads travel further than the weave beneath them, which reads as depth.
        .to("[data-hero-weave-base]", { yPercent: -8 }, 0)
        .to("[data-hero-paisley-fg]", { yPercent: -16 }, 0)
        .fromTo("[data-hero-zari-beam]", { xPercent: -120 }, { xPercent: 120 }, 0.1)
        .to("[data-hero-portrait]", { yPercent: -6, scale: 1.03 }, 0);
    });
    mm.add(`(max-width: 1023.98px) and ${MOTION_OK}`, () => {
      gsap.fromTo("[data-hero-portrait-image]", { scale: 1.03 }, { scale: 1, ease: "none", scrollTrigger: { ...scrollTrigger, end: "bottom top" } });
    });
    mm.add(MOTION_OK, () => {
      gsap.fromTo("[data-hero-selvedge]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { ...scrollTrigger, end: "+=45%" } });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} data-motion-section className="relative min-h-[760px] overflow-x-clip bg-[#071333] text-white flex items-center lg:min-h-screen">
      {/* Kanchipuram textile backdrop inspired by the supplied border artwork. */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div data-hero-weave-base className="hero-weave">
        <Image
          src="/images/imagehero.avif"
          alt=""
          fill
          priority
          sizes="100vw"
          aria-hidden="true"
          className="object-cover object-left opacity-75"
        />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,19,51,0.7)_0%,rgba(7,19,51,0.82)_44%,rgba(7,19,51,0.96)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,19,51,0.08)_0%,rgba(7,19,51,0.52)_100%)]" />
        {/* Gold threads traced from the same artwork, one plane closer. */}
        <div data-hero-paisley-fg className="hero-weave">
          <div className="hero-trace">
            <div className="zari-beam zari-beam-once" />
            <div data-hero-zari-beam className="zari-beam hidden lg:block" />
          </div>
        </div>
        <div className="absolute right-1/4 bottom-10 h-80 w-80 rounded-full bg-[#C9A227]/15 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[760px] w-full max-w-[1520px] grid-cols-1 items-center gap-8 px-5 pb-12 pt-32 sm:px-10 lg:min-h-screen lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 lg:px-12 lg:pb-8 lg:pt-28 xl:gap-16 xl:px-16">
        {/* Left Column: Brand Story & CTAs (Span 6) */}
        <div className="flex max-w-2xl flex-col justify-center">
          {/* Heritage Crest */}
          <div className="hero-rise mb-5 flex items-center gap-3.5">
            <span className="hero-rule h-px w-10 bg-[#D4AF37]" />
            <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#D4AF37]">
              Kanchipuram • Est. 1975 • Silk Mark Certified
            </span>
          </div>

          {/* Grand Headline */}
          <div className="mb-5">
            <h1 className="font-serif text-[2.75rem] font-normal leading-[1.02] tracking-[-0.01em] text-[#FAF7F0] sm:text-6xl lg:text-[3.5rem] xl:text-[clamp(3.75rem,5vw,4.5rem)]">
              <span className="hero-line" style={{ "--rise-delay": "0.09s" } as CSSProperties}><span>Sacred Weaves,</span></span>
              <span className="hero-line mt-2 font-light italic text-[#E5C158] sm:whitespace-nowrap" style={{ "--rise-delay": "0.18s" } as CSSProperties}><span>Timeless Heirlooms.</span></span>
            </h1>
          </div>

          {/* Subtext */}
          <p className="hero-rise mb-8 max-w-[34rem] border-l border-[#D4AF37]/50 pl-5 text-base font-light leading-[1.7] text-[#FAF7F0]/90 sm:text-lg" style={{ "--rise-delay": "0.12s" } as CSSProperties}>
            Rooted in the temple town of Kanchipuram, each NCS Santhanam saree is meticulously handwoven from pure mulberry silk and authentic zari—crafted to be passed down through generations.
          </p>

          {/* CTA Buttons */}
          <div className="hero-rise mb-10 flex flex-wrap items-center gap-4" style={{ "--rise-delay": "0.18s" } as CSSProperties}>
            <Link
              href="/wedding"
              className="zari-sheen group inline-flex h-12 w-full items-center justify-center gap-3 rounded-[2px] sm:w-72 bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#08153A] px-8 text-xs font-bold uppercase tracking-[0.16em] hover:from-[#C9A227] hover:to-[#D4AF37] hover:text-[#08153A] active:scale-[0.98] transition-all duration-300 shadow-xl shadow-amber-950/20"
            >
              <span>Explore Wedding Silks</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>

            <Link
              href="/collections"
              className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-[2px] sm:w-72 border border-[#FAF7F0]/50 hover:border-[#D4AF37] px-8 text-xs font-semibold uppercase tracking-[0.16em] active:scale-[0.98] text-white hover:text-[#D4AF37] transition-all duration-300 backdrop-blur-xs bg-white/[0.02]"
            >
              <span>Browse All Collections</span>
            </Link>
          </div>

          {/* Trust Anchors Row */}
          <div className="hero-rise relative max-w-lg" style={{ "--rise-delay": "0.24s" } as CSSProperties}>
          <DrawnRule duration={0.7} className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-[#D4AF37]/70 to-[#D4AF37]/20" />
          <div className="grid grid-cols-3 divide-x divide-[#D4AF37]/40 border-t border-white/15 pt-5 [&>div]:px-2.5 sm:[&>div]:px-4 [&>div:first-child]:pl-0 [&>div:last-child]:pr-0">
            <div>
              <div className="font-serif text-2xl sm:text-[2rem] leading-tight text-[#FAF7F0]"><CountUp value={`${brandStats.yearsWeaving} Years`} /></div>
              <div className="text-[11.5px] uppercase tracking-[0.1em] sm:tracking-[0.18em] text-white/65 mt-1">Loom Mastery</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-[2rem] leading-tight text-[#FAF7F0]"><CountUp value="100% Pure" delay={0.15} /></div>
              <div className="text-[11.5px] uppercase tracking-[0.1em] sm:tracking-[0.18em] text-white/65 mt-1">Silk & Real Zari</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-[2rem] leading-tight text-[#FAF7F0]"><CountUp value={brandStats.bridesAdorned} delay={0.3} /></div>
              <div className="text-[11.5px] uppercase tracking-[0.1em] sm:tracking-[0.18em] text-white/65 mt-1">Brides Adorned</div>
            </div>
          </div>
          </div>
        </div>

        {/* Right Column: Visual Draping Showcase (Span 6) */}
        <div data-hero-portrait className="relative flex h-[min(520px,70vh)] w-full items-center justify-center sm:h-[min(620px,70vh)] lg:h-[68vh] lg:min-h-[420px] lg:max-h-[720px]">
          <div className="relative h-full w-full overflow-hidden rounded-[1.25rem] border border-[#E5C158]/25 shadow-[0_32px_80px_rgba(0,0,0,0.38)]">
            <div data-hero-portrait-image className="absolute inset-0"><HeroPortrait /></div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071333]/30 via-transparent to-transparent" />
          </div>
        </div>
      </div>
      {/* The gold selvedge between the navy hero and the cream section below. */}
      <div data-hero-selvedge aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-0.5 bg-gradient-to-r from-[#A67C1A] via-[#E5C158] to-[#A67C1A]" />
    </section>
  );
}
