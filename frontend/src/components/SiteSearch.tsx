"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { products } from "@/data/mock";
import { suggestProducts } from "@/lib/product-search";

function highlight(name: string, query: string) {
    const term = query.trim();
    const start = name.toLowerCase().indexOf(term.toLowerCase());
    if (start < 0) return name;
    return (
        <>
            {name.slice(0, start)}
            <mark className="bg-transparent text-[#E5C158]">{name.slice(start, start + term.length)}</mark>
            {name.slice(start + term.length)}
        </>
    );
}

export default function SiteSearch({ onNavigate }: { onNavigate: () => void }) {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const suggestions = suggestProducts(products, query);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
        onNavigate();
    };

    return (
        <div onKeyDown={(e) => {
            if (e.key === "Escape") return onNavigate();
            if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
            e.preventDefault();
            const items = [...e.currentTarget.querySelectorAll<HTMLElement>("input, a")];
            const next = items.indexOf(document.activeElement as HTMLElement) + (e.key === "ArrowDown" ? 1 : -1);
            items[(next + items.length) % items.length]?.focus();
        }} className="absolute left-0 right-0 top-full bg-[var(--navy)] border-t border-white/10 shadow-lg">
            <div className="container mx-auto px-6 lg:px-8 py-4">
                <form role="search" onSubmit={handleSubmit}>
                    <input
                        type="search"
                        autoFocus
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search sarees, silks and weaves"
                        aria-label="Search products"
                        className="w-full bg-white px-4 py-3 text-sm text-[var(--navy)] outline-none focus:ring-2 focus:ring-[var(--gold)]"
                    />
                </form>
                {query.trim() && (
                    <ul className="mt-2 divide-y divide-white/10">
                        {suggestions.map((product) => (
                            <li key={product.id}>
                                <Link
                                    href={`/shop/product/${product.id}`}
                                    onClick={onNavigate}
                                    className="flex min-h-11 items-center gap-4 py-2 text-sm text-white hover:text-[#E5C158]"
                                >
                                    <Image src={product.images[0]} alt="" width={48} height={64} className="h-16 w-12 shrink-0 object-cover object-top" />
                                    <span className="min-w-0 flex-1">
                                        <span className="block">{highlight(product.name, query)}</span>
                                        <span className="block text-[11.5px] uppercase tracking-[0.18em] text-white/60">{product.category}</span>
                                    </span>
                                    <span className="shrink-0 text-xs tabular-nums text-white/70">₹{product.price.toLocaleString('en-IN')}</span>
                                </Link>
                            </li>
                        ))}
                        {suggestions.length === 0 && (
                            <li className="py-3 text-sm text-white/70">No matching weaves</li>
                        )}
                        {suggestions.length > 0 && (
                            <li>
                                <Link href={`/shop?q=${encodeURIComponent(query.trim())}`} onClick={onNavigate} className="flex min-h-11 items-center text-xs uppercase tracking-[0.2em] text-[#E5C158]">
                                    View all results
                                </Link>
                            </li>
                        )}
                    </ul>
                )}
            </div>
        </div>
    );
}
