"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import KorvaiRails from "@/components/motion/KorvaiRails";
import RevealGroup from "@/components/motion/Reveal";
import TextileLayer from "@/components/motion/TextileLayer";
import TiltCard, { GoldTrace } from "@/components/motion/TiltCard";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/motion";

const products = [
    {
        id: 1,
        name: "Royal Kanchipuram Silk",
        price: "₹45,000",
        originalPrice: "₹52,000",
        category: "Wedding Collection",
        href: "/shop/product/p1",
        image: "/images/collections/Gemini_Generated_Image_a504fwa504fwa504.webp",
    },
    {
        id: 2,
        name: "Classic Gold Border Pattu",
        price: "₹38,000",
        category: "Kanchipuram",
        href: "/shop/product/p2",
        image: "/images/collections/Gemini_Generated_Image_bhmtv9bhmtv9bhmt.webp",
    },
    {
        id: 3,
        name: "Soft Silk Pastel Dreams",
        price: "₹18,500",
        category: "Soft Silk",
        href: "/shop/product/p3",
        image: "/images/collections/Gemini_Generated_Image_vdqny5vdqny5vdqn.webp",
    },
    {
        id: 4,
        name: "Temple Zari Weave",
        price: "₹55,000",
        category: "Wedding Collection",
        href: "/shop/product/p4",
        image: "/images/collections/Gemini_Generated_Image_vkgvmnvkgvmnvkgv.webp",
    },
];

export default function FeaturedProducts() {
    const beam = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            gsap.fromTo(beam.current, { xPercent: -120 }, { xPercent: 120, ease: "none", scrollTrigger: { trigger: beam.current!.parentElement, start: "top 90%", end: "bottom 10%", scrub: 1.2 } });
        });
        return () => mm.revert();
    });

    return (
        <section className="py-16 lg:py-28 textile-butta textile-live" data-motion-section>
            <TextileLayer variant="butta" soft />
            <KorvaiRails />
            <div aria-hidden="true" className="butta-shimmer"><div ref={beam} className="zari-beam" /></div>
            <div className="container mx-auto px-6 lg:px-12">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 lg:mb-16"
                >
                    <div>
                        <div className="w-10 h-[2px] bg-[var(--gold)] mb-6" />
                        <h2 className="font-serif text-4xl md:text-5xl font-light text-[var(--navy)] mb-3">
                            Featured Pieces
                        </h2>
                        <p className="text-[var(--text-muted)] max-w-md">
                            Handpicked selections from our most cherished collections.
                        </p>
                    </div>
                    <Link
                        href="/shop"
                        className="hidden md:inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors duration-300 mt-6 md:mt-0"
                    >
                        View All
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                </motion.div>

                {/* Products Grid */}
                <RevealGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {products.map((product) => (
                        <div key={product.id} data-reveal>
                            <TiltCard max={4}>
                            <Link href={product.href} className="group block">
                                {/* Image */}
                                <div className="relative aspect-[3/4] overflow-hidden bg-[var(--white)] mb-4 border border-[var(--grey-light)]">
                                    {/* Product Image */}
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        sizes="(min-width: 1024px) 25vw, 50vw"
                                        className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                                    />

                                    <GoldTrace />

                                    {/* Overlay gradient for hover effect */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                    {/* Quick View Overlay */}
                                    <div className="absolute inset-0 bg-[var(--navy)]/0 group-hover:bg-[var(--navy)]/20 transition-colors duration-300 flex items-center justify-center">
                                        <span className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 text-white text-xs tracking-[0.2em] uppercase px-6 py-3 border border-white/50 transition-all duration-300">
                                            View Details
                                        </span>
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div className="text-center">
                                    <p className="text-[11.5px] tracking-[0.2em] uppercase text-[var(--text-muted)] mb-2">
                                        {product.category}
                                    </p>
                                    <h3 className="font-serif text-xl text-[var(--navy)] mb-2 group-hover:text-[var(--gold)] transition-colors duration-300">
                                        {product.name}
                                    </h3>
                                    <div className="flex items-center justify-center gap-2 tabular-nums">
                                        <span className="text-sm text-[var(--navy)] font-medium">
                                            {product.price}
                                        </span>
                                        {product.originalPrice && (
                                            <span className="text-sm text-[var(--ink-muted)] line-through">
                                                {product.originalPrice}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                            </TiltCard>
                        </div>
                    ))}
                </RevealGroup>

                {/* Mobile View All */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-center mt-10 md:hidden"
                >
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors duration-300"
                    >
                        View All Products
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
