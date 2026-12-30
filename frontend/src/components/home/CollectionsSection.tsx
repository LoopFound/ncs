"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const collections = [
    {
        id: 1,
        title: "Wedding Silks",
        subtitle: "Bridal Collection",
        href: "/shop?category=wedding",
        image: "/images/collections/wedding.webp",
    },
    {
        id: 2,
        title: "Kanchipuram Classics",
        subtitle: "Heritage Weaves",
        href: "/shop?category=kanchipuram",
        image: "/images/collections/kanchipuram.webp",
    },
    {
        id: 3,
        title: "Soft Silks",
        subtitle: "Everyday Elegance",
        href: "/shop?category=soft-silk",
        image: "/images/collections/soft-silk.webp",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
        },
    },
};

export default function CollectionsSection() {
    return (
        <section className="py-16 lg:py-28 textile-temple motif-soft">
            <div className="container mx-auto px-6 lg:px-12">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 lg:mb-20"
                >
                    <div className="w-10 h-[2px] bg-[var(--gold)] mx-auto mb-6" />
                    <h2 className="font-serif text-4xl md:text-5xl font-light text-[var(--navy)] mb-4">
                        Our Collections
                    </h2>
                    <p className="text-[var(--text-muted)] max-w-md mx-auto">
                        Explore our carefully curated collections, each telling a story of heritage and elegance.
                    </p>
                </motion.div>

                {/* Collections Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                >
                    {collections.map((collection) => (
                        <motion.div key={collection.id} variants={itemVariants}>
                            <Link href={collection.href} className="group block transition-transform duration-500 hover:-translate-y-1 motion-reduce:transform-none">
                                <div className="relative aspect-[3/4] overflow-hidden bg-[var(--white)] border border-[var(--grey-light)]">
                                    {/* Collection Image */}
                                    <Image
                                        src={collection.image}
                                        alt={collection.title}
                                        fill
                                        sizes="(min-width: 768px) 33vw, 100vw"
                                        className="object-cover group-hover:scale-[1.04] transition-transform duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                                    />

                                    {/* Texture Overlay (Reveal on Hover) */}
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 bg-white/5"
                                    >
                                        <div className="absolute inset-0 animate-slow-pan" />
                                    </div>

                                    {/* Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/90 via-[var(--navy)]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

                                    {/* Content (Slide Up) */}
                                    <div className="absolute inset-0 flex flex-col justify-end p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="text-[11.5px] tracking-[0.3em] uppercase text-[var(--gold)] mb-2 group-hover:text-white transition-colors duration-300">
                                            {collection.subtitle}
                                        </span>
                                        <h3 className="font-serif text-2xl lg:text-3xl text-white group-hover:text-[var(--gold)] transition-colors duration-300">
                                            {collection.title}
                                        </h3>

                                        {/* Arrow & Button */}
                                        <div className="mt-6 overflow-hidden">
                                            <div className="flex items-center gap-3 text-sm tracking-wider uppercase text-white/90">
                                                <span className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-500 delay-75">
                                                    Explore Collection
                                                </span>
                                                <svg
                                                    width="20"
                                                    height="20"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    className="transform group-hover:translate-x-2 transition-transform duration-300"
                                                >
                                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                {/* View All Link */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-center mt-12"
                >
                    <Link
                        href="/collections"
                        className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors duration-300"
                    >
                        View All Collections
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
