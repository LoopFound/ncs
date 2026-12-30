"use client";

import { Suspense, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/mock";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import RevealGroup from "@/components/motion/Reveal";
import TiltCard from "@/components/motion/TiltCard";
import RelatedProducts from "@/components/shop/RelatedProducts";
import QuickViewDialog from "@/components/shop/QuickViewDialog";
import { applyFilters, fabricOf, matchesCategory, NO_FILTERS, PRICE_RANGES } from "@/lib/product-search";

interface ProductListingProps {
    initialCategory?: string;
}

// Existing site copy, reused as the category introductions.
const INTRO: Record<string, string> = {
    wedding: "Handwoven masterpieces for the bride and her entourage.",
    kanchipuram: "The authentic weave of Kanchipuram, preserved in its purest form.",
    traditional: "Traditional Kanchipuram silk sarees with Korvai borders and classic motifs.",
    borderless: "A contemporary drape with no border, allowing the seamless all-over zari body and pallu to take centre stage.",
    "fancy kanjivarams": "Modern fancy Kanjivaram silk sarees in shot silks and new motifs.",
    exclusives: "Collector-grade exclusive Kanjivaram silk sarees.",
    "soft silk": "Contemporary lightweight silks for effortless elegance.",
    "gift sarees": "Thoughtful tokens of tradition for your loved ones.",
    gifts: "Thoughtful tokens of tradition for your loved ones.",
    pavadas: "Pure silk Kanchipuram pattu pavadas for family celebrations.",
    dupattas: "Handwoven pure silk dupattas with zari detailing.",
    "men's corner": "Pure silk dhotis and angavastrams for ceremonies and festivals.",
    materials: "Pure silk brocade fabric for blouses and custom garments.",
};

const CHIPS = [
    ["All View", "/shop"], ["Wedding Silks", "/wedding"], ["Kanchipuram", "/kanchipuram"], ["Traditional", "/kanchipuram/traditional"],
    ["Borderless", "/kanchipuram/borderless"], ["Fancy Kanjivarams", "/kanchipuram/fancy-kanjivarams"], ["Exclusives", "/kanchipuram/exclusives"],
    ["Soft Silks", "/soft-silk"], ["Gift Sarees", "/gift-sarees"], ["Pavadas", "/pavadas"], ["Dupattas", "/dupattas"],
    ["Men's Corner", "/mens-corner"], ["Materials", "/materials"],
];

const SUB_CATEGORIES = ["traditional", "borderless", "fancy kanjivarams", "exclusives"];

// The fallback renders the full grid, so products are in the server HTML before the URL is read.
export default function ProductListing(props: ProductListingProps) {
    return (
        <Suspense fallback={<ListingView {...props} categoryParam={null} queryParam="" />}>
            <ListingWithParams {...props} />
        </Suspense>
    );
}

function ListingWithParams(props: ProductListingProps) {
    const searchParams = useSearchParams();
    return <ListingView {...props} categoryParam={searchParams.get("category")} queryParam={searchParams.get("q") ?? ""} />;
}

function ListingView({ initialCategory, categoryParam, queryParam }: ProductListingProps & { categoryParam: string | null; queryParam: string }) {
    const { addToCart } = useCart();
    const activeCategory = initialCategory || categoryParam;
    const [sort, setSort] = useState("");
    const [showFilters, setShowFilters] = useState(false);
    const [addedId, setAddedId] = useState<string | null>(null);
    const [filters, setFilters] = useState({ ...NO_FILTERS, query: queryParam });
    const [lastQueryParam, setLastQueryParam] = useState(queryParam);
    const [quickViewId, setQuickViewId] = useState<string | null>(null);

    // A new header search replaces whatever is typed in the page's own search box.
    if (queryParam !== lastQueryParam) {
        setLastQueryParam(queryParam);
        setFilters({ ...filters, query: queryParam });
    }

    const categoryProducts = activeCategory
        ? products.filter((p) => matchesCategory(p, activeCategory))
        : products;
    const matches = applyFilters(categoryProducts, filters);
    const filteredProducts = sort === "newest"
        ? [...matches].sort((a, b) => Number(b.tags.includes("New")) - Number(a.tags.includes("New")))
        : sort
            ? [...matches].sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price))
            : matches;
    const typeOptions = [...new Set(categoryProducts.map((p) => p.category))];
    const fabricOptions = [...new Set(categoryProducts.map(fabricOf))].sort();
    const hasFilters = Object.values(filters).some(Boolean);
    const quickViewProduct = products.find((p) => p.id === quickViewId);
    const fieldClass = "h-12 w-full rounded-[2px] border border-[var(--border-warm)] bg-white px-3 text-sm text-[var(--charcoal)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]";

    const titleKey = activeCategory?.toLowerCase().replace(/-/g, " ");
    const collectionTitle = titleKey === "wedding"
        ? "Wedding Collection"
        : titleKey === "kanchipuram"
            ? "Kanchipuram Classics"
            : titleKey === "soft silk"
                ? "Soft Silks"
                : titleKey === "gifts"
                    ? "Gift Collections"
                    : titleKey === "new"
                        ? "What's New"
                        : activeCategory || "The Heritage Collection";
    const intro = titleKey ? INTRO[titleKey] : undefined;
    const parent = titleKey && SUB_CATEGORIES.includes(titleKey) ? { label: "Kanchipuram", href: "/kanchipuram" } : null;
    const isThin = Boolean(intro) && categoryProducts.length <= 2;

    return (
        <div className="pt-header pb-24 min-h-[75vh]">
            <div className="container mx-auto px-6 lg:px-12">

                {activeCategory && (
                    <nav aria-label="Breadcrumb" className="mb-6 text-[11.5px] uppercase tracking-[0.2em] text-[var(--charcoal-muted)]">
                        <Link href="/">Home</Link>
                        {parent && <> <span className="mx-2">/</span> <Link href={parent.href}>{parent.label}</Link></>}
                        <span className="mx-2">/</span> <span aria-current="page" className="text-[var(--navy)]">{collectionTitle}</span>
                    </nav>
                )}

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
                    <div className="space-y-3">
                        {!activeCategory && (
                            <span className="block text-[11px] font-semibold leading-none tracking-[0.28em] uppercase text-[var(--charcoal-muted)]">
                                All Products
                            </span>
                        )}
                        <h1 className="font-serif text-4xl lg:text-5xl font-light leading-none tracking-tight text-[var(--charcoal)]">
                            {collectionTitle}
                        </h1>
                        {intro && <p className="max-w-xl text-[var(--charcoal-muted)]">{intro}</p>}
                    </div>

                    <div className="text-sm leading-relaxed text-[var(--charcoal-muted)] font-medium md:pb-1">
                        Showing {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"}
                    </div>
                </div>

                {/* Mobile category chips */}
                <nav aria-label="Categories" className="-mx-5 mb-4 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6 lg:hidden">
                    {CHIPS.map(([label, href]) => (
                        <Link key={href} href={href} className="flex min-h-11 shrink-0 items-center rounded-full border border-[var(--border-warm)] bg-white px-4 text-xs text-[var(--navy)]">{label}</Link>
                    ))}
                </nav>
                <button type="button" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters} aria-controls="listing-filters" className="mb-4 h-12 w-full rounded-[2px] border border-[var(--navy)] text-xs uppercase tracking-[0.16em] text-[var(--navy)] sm:hidden">
                    Filter &amp; Sort
                </button>

                {/* Search + Filters */}
                <div id="listing-filters" className={`${showFilters ? "grid" : "hidden"} gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] mb-12`}>
                    <input
                        type="search"
                        value={filters.query}
                        onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                        placeholder="Search this collection"
                        aria-label="Search this collection"
                        className={`${fieldClass} sm:col-span-2 lg:col-span-1`}
                    />
                    <select aria-label="Filter by price" value={filters.price} onChange={(e) => setFilters({ ...filters, price: e.target.value })} className={fieldClass}>
                        <option value="">Any price</option>
                        {PRICE_RANGES.map((range) => <option key={range.id} value={range.id}>{range.label}</option>)}
                    </select>
                    <select aria-label="Filter by product type" value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} className={fieldClass}>
                        <option value="">All types</option>
                        {typeOptions.map((type) => <option key={type} value={type}>{type}</option>)}
                    </select>
                    <select aria-label="Filter by fabric" value={filters.fabric} onChange={(e) => setFilters({ ...filters, fabric: e.target.value })} className={fieldClass}>
                        <option value="">All fabrics</option>
                        {fabricOptions.map((fabric) => <option key={fabric} value={fabric}>{fabric}</option>)}
                    </select>
                    <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} className={fieldClass}>
                        <option value="">Featured</option>
                        <option value="newest">Newest</option>
                        <option value="low">Price: Low to High</option>
                        <option value="high">Price: High to Low</option>
                    </select>
                    <button
                        onClick={() => setFilters(NO_FILTERS)}
                        disabled={!hasFilters}
                        className="min-h-11 px-4 text-xs uppercase tracking-widest text-[var(--navy)] underline underline-offset-4 disabled:opacity-40 disabled:no-underline"
                    >
                        Clear
                    </button>
                </div>

                {/* Layout: Sidebar + Grid */}
                <div className="grid lg:grid-cols-4 gap-12">
                    {/* Sidebar Filters */}
                    <div className="hidden lg:block space-y-8">
                        <div>
                            <h2 className="font-serif text-lg mb-4 text-[var(--navy)]">Categories</h2>
                            <ul className="space-y-3 text-sm text-[var(--charcoal-light)]">
                                <li><Link href="/shop" className={`hover:text-[var(--gold-text)] ${!activeCategory ? 'text-[var(--gold-text)] font-semibold' : ''}`}>All View</Link></li>
                                <li><Link href="/wedding" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Wedding' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Wedding Silks</Link></li>
                                <li>
                                    <Link href="/kanchipuram" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Kanchipuram' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Kanchipuram</Link>
                                    <ul className="pl-4 mt-2 space-y-2 text-xs border-l border-[var(--border)]">
                                        <li><Link href="/kanchipuram/traditional" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Traditional' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Traditional</Link></li>
                                        <li><Link href="/kanchipuram/borderless" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Borderless' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Borderless</Link></li>
                                        <li><Link href="/kanchipuram/fancy-kanjivarams" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Fancy Kanjivarams' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Fancy Kanjivarams</Link></li>
                                        <li><Link href="/kanchipuram/exclusives" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Exclusives' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Exclusives</Link></li>
                                    </ul>
                                </li>
                                <li><Link href="/soft-silk" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Soft Silk' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Soft Silks</Link></li>
                                <li><Link href="/gift-sarees" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Gift Sarees' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Gift Sarees</Link></li>
                                <li><Link href="/pavadas" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Pavadas' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Pavadas</Link></li>
                                <li><Link href="/dupattas" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Dupattas' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Dupattas</Link></li>
                                <li><Link href="/mens-corner" className={`hover:text-[var(--gold-text)] ${activeCategory === "Men's Corner" ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Men&apos;s Corner</Link></li>
                                <li><Link href="/materials" className={`hover:text-[var(--gold-text)] ${activeCategory === 'Materials' ? 'text-[var(--gold-text)] font-semibold' : ''}`}>Materials</Link></li>
                            </ul>
                        </div>

                        <div className="w-10 h-[1px] bg-[var(--border)]" />

                        <div>
                            <h2 className="font-serif text-lg mb-4 text-[var(--navy)]">Craftsmanship</h2>
                            <ul className="space-y-2 rounded border border-[var(--border-warm)] bg-white p-4 text-xs text-[var(--charcoal-light)]">
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
                                    <span>Silk Mark Authorized</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
                                    <span>Pure Silver & Gold Zari</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
                                    <span>Interlocking Korvai Technique</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="lg:col-span-3">
                        {filteredProducts.length > 0 ? (
                            <RevealGroup y={24} duration={0.65} stagger={0.08} ease="power2.out" resetKey={filteredProducts.map((p) => p.id).join()} className="relative grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
                                <AnimatePresence mode="popLayout" initial={false}>
                                {filteredProducts.map((product, index) => (
                                    <motion.div
                                        key={product.id}
                                        layout="position"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                    <div data-reveal className="h-full">
                                    <TiltCard max={4.5} lift={4} className="group flex flex-col h-full relative bg-white p-2 sm:p-4 border border-[var(--border-warm)] rounded hover:shadow-lg transition-shadow duration-300">
                                        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#A67C1A] via-[#D4AF37] to-[#FFF0B8] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                                        <Link href={`/shop/product/${product.id}`} className="block relative aspect-[3/4] bg-[var(--greige)] overflow-hidden mb-4">
                                            <div className="absolute inset-0 bg-gray-100">
                                                {product.images[0] && (
                                                    <Image src={product.images[0]} alt={product.name} fill priority={index < 3} sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                                                )}
                                            </div>
                                        </Link>
                                        <button
                                            onClick={() => setQuickViewId(product.id)}
                                            className="-mt-2 mb-3 min-h-11 text-[11.5px] uppercase tracking-[0.2em] text-[var(--navy)] underline underline-offset-4 lg:absolute lg:inset-x-8 lg:top-[45%] lg:z-10 lg:m-0 lg:bg-white/95 lg:no-underline lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 transition-opacity"
                                        >
                                            Quick View
                                        </button>

                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <span className="text-[11.5px] uppercase tracking-widest text-[var(--gold-text)] font-semibold block mb-1">
                                                    {product.category}
                                                </span>
                                                <h2 className="font-serif text-base sm:text-xl text-[var(--navy)] group-hover:text-[var(--gold-text)] transition-colors line-clamp-2">
                                                    <Link href={`/shop/product/${product.id}`}>
                                                        {product.name}
                                                    </Link>
                                                </h2>
                                                <p className="text-sm font-semibold tabular-nums text-[var(--charcoal)] mt-2">
                                                    ₹{product.price.toLocaleString('en-IN')}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() => {
                                                    addToCart({
                                                        id: product.id,
                                                        name: product.name,
                                                        price: product.price,
                                                        image: product.images[0] || '',
                                                        category: product.category
                                                    });
                                                    setAddedId(product.id);
                                                    setTimeout(() => setAddedId(null), 1500);
                                                }}
                                                className="w-full mt-4 h-12 rounded-[2px] bg-[var(--navy)] text-white text-[11.5px] uppercase tracking-[0.2em] font-medium hover:bg-[var(--gold)] hover:text-[var(--navy)] transition-all duration-300"
                                            >
                                                {addedId === product.id ? "Added ✓" : "Add to Bag"}
                                            </button>
                                        </div>
                                    </TiltCard>
                                    </div>
                                    </motion.div>
                                ))}
                                </AnimatePresence>
                            </RevealGroup>
                        ) : (
                            <div className="text-center py-20 bg-[var(--cream)]/60 rounded-xl border border-[var(--border)] p-8">
                                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4 text-[var(--gold)] shadow-xs">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <circle cx="11" cy="11" r="8" />
                                        <path d="m21 21-4.3-4.3" />
                                    </svg>
                                </div>
                                <h2 className="font-serif text-2xl text-[var(--navy)] mb-2">No Weaves Found</h2>
                                <p className="text-sm text-[var(--charcoal-light)] max-w-md mx-auto mb-6">
                                    We currently do not have sarees matching your selection. Please explore our wider collection or speak to our Kanchipuram concierge.
                                </p>
                                <div className="flex flex-wrap items-center justify-center gap-4">
                                    <Link href="/shop" className="px-6 py-3 bg-[var(--navy)] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[var(--gold)] hover:text-[var(--navy)] transition-colors">
                                        View All Silks
                                    </Link>
                                    <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-[var(--navy)] text-[var(--navy)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--navy)] hover:text-white transition-colors">
                                        Ask Concierge
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                {isThin && (
                    <>
                        <div className="mt-16 rounded border border-[var(--border-warm)] bg-white p-8 text-center">
                            <h2 className="font-serif text-2xl text-[var(--navy)]">About this weave</h2>
                            <p className="mx-auto mt-2 max-w-xl text-[var(--charcoal-light)]">{intro}</p>
                            <p className="mt-4 text-sm">
                                Looking for a specific weave?{" "}
                                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-[var(--navy)]">Talk to our WhatsApp concierge</a>
                            </p>
                        </div>
                        <RelatedProducts title="You may also like" excludeIds={categoryProducts.map((p) => p.id)} />
                    </>
                )}
            </div>
            {quickViewProduct && (
                <QuickViewDialog product={quickViewProduct} onClose={() => setQuickViewId(null)} />
            )}
        </div>
    );
}
