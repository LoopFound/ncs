"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="pt-header pb-24">
            {/* Hero Section */}
            <section className="container mx-auto px-6 lg:px-12 mb-20 lg:mb-32">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <span className="text-xs tracking-[0.3em] uppercase text-[var(--charcoal-muted)] block mb-4">
                        Our Heritage
                    </span>
                    <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-[var(--charcoal)] mb-8">
                        Weaving Stories for Generations
                    </h1>
                    <p className="text-lg text-[var(--charcoal-light)] leading-relaxed max-w-2xl mx-auto">
                        Since 1975, NCS Santhanam has stood as a guardian of Kanchipuram&apos;s rich weaving legacy, transforming pure silk threads into heirlooms.
                    </p>
                </motion.div>
            </section>

            {/* Image Section */}
            <section className="container mx-auto px-6 lg:px-12 mb-24 lg:mb-32">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="aspect-[16/9] relative overflow-hidden"
                >
                    <img
                        src="/images/collections/kanchipuram.webp"
                        alt="Traditional Weaving"
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-black/10" />
                </motion.div>
            </section>

            {/* Values Grid */}
            <section className="container mx-auto px-6 lg:px-12 mb-24 lg:mb-32">
                <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
                    <div className="text-center">
                        <span aria-hidden="true" className="block font-serif text-lg text-[var(--gold-text)] mb-2">I</span>
                        <h3 className="font-serif text-3xl text-[var(--charcoal)] mb-4">Purity</h3>
                        <p className="text-[var(--charcoal-light)] leading-relaxed">
                            We use only the finest mulberry silk and pure zari, certified for authenticity. Our commitment to quality is unwavering.
                        </p>
                    </div>
                    <div className="text-center">
                        <span aria-hidden="true" className="block font-serif text-lg text-[var(--gold-text)] mb-2">II</span>
                        <h3 className="font-serif text-3xl text-[var(--charcoal)] mb-4">Craftsmanship</h3>
                        <p className="text-[var(--charcoal-light)] leading-relaxed">
                            Each saree is a labor of love, handwoven by master artisans who have inherited the skill from their forefathers.
                        </p>
                    </div>
                    <div className="text-center">
                        <span aria-hidden="true" className="block font-serif text-lg text-[var(--gold-text)] mb-2">III</span>
                        <h3 className="font-serif text-3xl text-[var(--charcoal)] mb-4">Tradition</h3>
                        <p className="text-[var(--charcoal-light)] leading-relaxed">
                            While we embrace contemporary designs, our heart beats for the classic motifs and techniques that define Kanchipuram.
                        </p>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="bg-[var(--greige)] py-24 lg:py-32">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="border-l border-[var(--gold)] pl-8 lg:pl-12 space-y-16">
                            <div className="relative">
                                <span className="absolute -left-[41px] lg:-left-[57px] top-2 w-4 h-4 rounded-full bg-[var(--gold)] border-4 border-[var(--greige)]" />
                                <span className="text-sm font-bold text-[var(--gold-text)] block mb-2">1975</span>
                                <h3 className="font-serif text-2xl text-[var(--charcoal)] mb-4">The Beginning</h3>
                                <p className="text-[var(--charcoal-light)]">Founded by N.C. Santhanam with a single loom and a vision to bring quality silk to the community.</p>
                            </div>
                            <div className="relative">
                                <span className="absolute -left-[41px] lg:-left-[57px] top-2 w-4 h-4 rounded-full bg-[var(--gold)] border-4 border-[var(--greige)]" />
                                <span className="text-sm font-bold text-[var(--gold-text)] block mb-2">1995</span>
                                <h3 className="font-serif text-2xl text-[var(--charcoal)] mb-4">Expanding Horizons</h3>
                                <p className="text-[var(--charcoal-light)]">Expanded to a larger showroom in Kanchipuram, becoming a trusted name for wedding silks.</p>
                            </div>
                            <div className="relative">
                                <span className="absolute -left-[41px] lg:-left-[57px] top-2 w-4 h-4 rounded-full bg-[var(--gold)] border-4 border-[var(--greige)]" />
                                <span className="text-sm font-bold text-[var(--gold-text)] block mb-2">Present Day</span>
                                <h3 className="font-serif text-2xl text-[var(--charcoal)] mb-4">A Global Legacy</h3>
                                <p className="text-[var(--charcoal-light)]">Serving customers worldwide through our online boutique while maintaining our roots in tradition.</p>
                            </div>
                        </div>
                        <blockquote className="font-serif text-3xl lg:text-4xl italic text-center text-[var(--navy)]">
                            True luxury lies in the perfection of craft.
                        </blockquote>
                    </div>
                </div>
            </section>

            <section className="container mx-auto px-6 lg:px-12 pt-24 text-center">
                <h2 className="font-serif text-4xl text-[var(--navy)] mb-8">Visit our showroom in Kanchipuram</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    <Link href="/contact" className="inline-flex h-12 items-center rounded-[2px] bg-[var(--navy)] px-8 text-xs uppercase tracking-[0.16em] !text-white">Contact Us</Link>
                    <Link href="/shop" className="inline-flex h-12 items-center rounded-[2px] border border-[var(--navy)] px-8 text-xs uppercase tracking-[0.16em] text-[var(--navy)]">Shop Sarees</Link>
                </div>
            </section>
        </div>
    );
}
