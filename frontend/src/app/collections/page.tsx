"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { collections, products } from "@/data/mock";
import TiltCard from "@/components/motion/TiltCard";
import { matchesCategory } from "@/lib/product-search";

export default function CollectionsPage() {
    return (
        <div className="pt-header pb-24">
            <div className="container mx-auto px-6 lg:px-12">
                {/* Header */}
                <div className="text-center mb-16 lg:mb-24">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="font-serif text-5xl md:text-6xl font-light text-[var(--charcoal)] mb-6"
                    >
                        Our Collections
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--charcoal-muted)] max-w-xl mx-auto"
                    >
                        Explore our diverse range of handcrafted silks, from bridal masterpieces to contemporary elegance.
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 text-center gap-8 lg:gap-12">
                    {collections.map((collection, index) => (
                        <motion.div
                            key={collection.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <Link href={`/shop?category=${collection.slug}`} className="group block">
                                <TiltCard max={4.5}>
                                <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-[var(--greige)]">
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10" />

                                    <div data-tilt-image className="absolute -inset-1.5">
                                    <Image
                                        src={collection.image}
                                        alt={collection.title}
                                        fill
                                        sizes="(min-width: 768px) 50vw, 100vw"
                                        className="object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                                    />
                                    </div>
                                    <span aria-hidden="true" className="zari-rim" />
                                </div>

                                <h2 className="font-serif text-3xl text-[var(--charcoal)] mb-3 group-hover:text-[var(--gold)] transition-colors">
                                    {collection.title}
                                </h2>
                                <p className="text-[11.5px] uppercase tracking-[0.2em] text-[var(--gold-text)] mb-2">
                                    {products.filter((p) => matchesCategory(p, collection.slug)).length} pieces
                                </p>
                                <p className="text-[var(--charcoal-light)] text-sm max-w-sm mx-auto mb-4">
                                    {collection.description}
                                </p>

                                <span className="inline-block text-xs uppercase tracking-[0.2em] text-[var(--charcoal)] border-b border-[var(--charcoal)] pb-1 group-hover:text-[var(--gold)] group-hover:border-[var(--gold)] transition-all">
                                    View Collection
                                </span>
                                </TiltCard>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <nav aria-label="More from our looms" className="mt-20 text-center">
                    <h2 className="font-serif text-2xl text-[var(--navy)] mb-6">More from our looms</h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {[["Pavadas", "/pavadas"], ["Dupattas", "/dupattas"], ["Men's Corner", "/mens-corner"], ["Materials", "/materials"]].map(([label, href]) => (
                            <Link key={href} href={href} className="flex min-h-11 items-center rounded-full border border-[var(--border-warm)] bg-white px-5 text-xs uppercase tracking-widest text-[var(--navy)]">{label}</Link>
                        ))}
                    </div>
                </nav>
            </div>
        </div>
    );
}
