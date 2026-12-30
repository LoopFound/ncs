"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/mock";
import { useParams, notFound } from "next/navigation";
import { useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import RelatedProducts from "@/components/shop/RelatedProducts";

export default function ProductDetailPage() {
    const params = useParams();
    const { addToCart } = useCart();
    const product = products.find((p) => p.id === params.id || p.slug === params.id);
    const [activeImage, setActiveImage] = useState(0);

    const [added, setAdded] = useState(false);
    const zoomRef = useRef<HTMLDialogElement>(null);
    const touchX = useRef(0);

    if (!product) {
        return notFound();
    }

    const isSaree = !["Pavadas", "Dupattas", "Men's Corner", "Materials"].includes(product.category);
    const price = `₹${product.price.toLocaleString("en-IN")}`;
    const step = (by: number) => setActiveImage((i) => (i + by + product.images.length) % product.images.length);
    const addToBag = () => {
        addToCart({ id: product.id, name: product.name, price: product.price, image: product.images[0] || '', category: product.category });
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    return (
        <div className="pt-header pb-24">
            <div className="container mx-auto px-6 lg:px-12">
                {/* Breadcrumb */}
                <div className="text-[11.5px] uppercase tracking-[0.2em] text-[var(--charcoal-muted)] mb-12">
                    <Link href="/" className="hover:text-[var(--gold)] transition-colors">Home</Link>
                    <span className="mx-3 opacity-30">/</span>
                    <Link href="/shop" className="hover:text-[var(--gold)] transition-colors">Shop</Link>
                    <span className="mx-3 opacity-30">/</span>
                    <span className="text-[var(--navy)]">{product.name}</span>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Image Gallery */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="aspect-[3/4] bg-white relative overflow-hidden rounded shadow-sm"
                            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
                            onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}
                        >
                            {product.images[activeImage] ? (
                                <Image
                                    src={product.images[activeImage]}
                                    alt={product.name}
                                    fill
                                    priority
                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                    className="object-cover"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center bg-[var(--greige)]">
                                    <span className="text-[var(--navy)]/30 text-xs tracking-widest uppercase italic">
                                        Ethereal Silk Masterpiece
                                    </span>
                                </div>
                            )}
                            <button type="button" onClick={() => zoomRef.current?.showModal()} aria-label="Zoom image" className="absolute inset-0 cursor-zoom-in" />
                        </motion.div>
                        <dialog ref={zoomRef} onClick={() => zoomRef.current?.close()} aria-label={`${product.name}, enlarged`} className="m-auto h-[92vh] w-[92vw] bg-black/90 p-0 backdrop:bg-black/80">
                            <div className="relative h-full w-full cursor-zoom-out">
                                <Image src={product.images[activeImage]} alt={product.name} fill sizes="92vw" className="object-contain" />
                                <button type="button" aria-label="Close zoom" className="absolute right-2 top-2 min-h-11 min-w-11 text-2xl text-white">&times;</button>
                            </div>
                        </dialog>

                        <div className="grid grid-cols-4 gap-4">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`aspect-[3/4] bg-white relative overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-[var(--gold)]' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                >
                                    <Image src={img} alt={`${product.name} view ${idx + 1}`} fill sizes="(min-width: 1024px) 12vw, 25vw" className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="lg:sticky lg:top-36 h-fit">
                        <div className="mb-8">
                            <span className="text-[11.5px] uppercase tracking-[0.3em] text-[var(--gold-text)] font-bold mb-3 block">
                                {product.category}
                            </span>
                            <h1 className="font-serif text-4xl lg:text-5xl text-[var(--navy)] mb-6 leading-[1.1]">
                                {product.name}
                            </h1>
                            <div className="flex items-center gap-6 tabular-nums">
                                <span className="text-3xl text-[var(--navy)] font-light">₹{product.price.toLocaleString('en-IN')}</span>
                                {product.originalPrice && (
                                    <span className="text-xl text-[var(--ink-muted)] line-through font-light">
                                        ₹{product.originalPrice.toLocaleString('en-IN')}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="w-full h-[1px] bg-[var(--border)] mb-10" />

                        <div className="prose prose-sm mb-12">
                            <p className="text-[var(--text-body)] leading-relaxed italic opacity-80">
                                {product.description}
                            </p>
                        </div>

                        <div className="space-y-8 mb-12">
                            <div>
                                <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[var(--navy)] mb-4">The Craftsmanship</h2>
                                <dl className="border-t border-[var(--border-warm)]">
                                    {product.details.map((detail) => {
                                        const [label, ...value] = detail.split(": ");
                                        return (
                                            <div key={detail} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-[var(--border-warm)] py-3">
                                                <dt className="text-xs uppercase tracking-widest text-[var(--gold-text)]">{label}</dt>
                                                <dd className="text-[0.9375rem] text-[var(--text-body)]">{value.join(": ")}</dd>
                                            </div>
                                        );
                                    })}
                                </dl>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-4 mb-12">
                            <button
                                onClick={addToBag}
                                className="w-full bg-[var(--navy)] text-white py-5 text-xs tracking-[0.2em] uppercase font-bold hover:bg-[var(--gold)] hover:text-[var(--navy)] transition-all duration-300 shadow-xl shadow-blue-900/10"
                            >
                                {added ? "Added ✓" : "Add to Bag"}
                            </button>
                            <Link
                                href={`/contact?product=${product.id}`}
                                className="block w-full border border-[var(--navy)] text-center text-[var(--navy)] py-5 text-xs tracking-[0.2em] uppercase font-bold hover:bg-[var(--navy)] hover:text-white transition-all duration-300"
                            >
                                {isSaree ? "Enquire About This Saree" : "Enquire About This Piece"}
                            </Link>
                        </div>

                        <div className="mb-8 space-y-2 text-sm text-[var(--charcoal-light)]">
                            <p>Complimentary insured shipping across India.</p>
                            <p>Pure silk sarees carry the Silk Mark tag of the Central Silk Board.</p>
                            <p>
                                <Link href="/faq" className="underline underline-offset-4">Care Guide</Link>
                                <span className="mx-3">·</span>
                                <Link href="/policies/shipping" className="underline underline-offset-4">Shipping Policy</Link>
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-8">
                            <div className="flex flex-col items-center gap-2 text-center">
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-[var(--gold)]">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 6L9 17l-5-5" /></svg>
                                </div>
                                <span className="text-[11.5px] uppercase tracking-widest text-[var(--navy)]/60 font-medium">100% Authentic Silk</span>
                            </div>
                            <div className="flex flex-col items-center gap-2 text-center">
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-[var(--gold)]">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                </div>
                                <span className="text-[11.5px] uppercase tracking-widest text-[var(--navy)]/60 font-medium">Secured Payment</span>
                            </div>
                            <div className="flex flex-col items-center gap-2 text-center">
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-[var(--gold)]">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /></svg>
                                </div>
                                <span className="text-[11.5px] uppercase tracking-widest text-[var(--navy)]/60 font-medium">Global Delivery</span>
                            </div>
                        </div>
                    </div>
                </div>
                <RelatedProducts title="You may also like" excludeIds={[product.id]} category={product.category} />
            </div>
            <div className="sticky bottom-0 z-30 mt-8 flex items-center justify-between gap-4 border-t border-[var(--border-warm)] bg-white px-5 py-3 lg:hidden">
                <span className="font-semibold tabular-nums text-[var(--navy)]">{price}</span>
                <button type="button" onClick={addToBag} className="h-12 flex-1 max-w-56 rounded-[2px] bg-[var(--navy)] text-xs uppercase tracking-[0.16em] text-white">
                    {added ? "Added ✓" : "Add to Bag"}
                </button>
            </div>
        </div>
    );
}
