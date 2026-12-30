import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/mock";

export default function RelatedProducts({ title, excludeIds = [], category }: { title: string; excludeIds?: string[]; category?: string }) {
    const others = products.filter((p) => !excludeIds.includes(p.id));
    // Same category first, then the rest of the catalogue.
    const picks = [...others.filter((p) => p.category === category), ...others.filter((p) => p.category !== category)].slice(0, 4);

    return (
        <section className="mt-16 lg:mt-24">
            <h2 className="font-serif text-3xl text-[var(--navy)] mb-8 text-center">{title}</h2>
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
                {picks.map((product) => (
                    <li key={product.id}>
                        <Link href={`/shop/product/${product.id}`} className="group block text-center">
                            <span className="relative block aspect-[3/4] overflow-hidden rounded bg-[var(--greige)]">
                                <Image src={product.images[0]} alt={product.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                            </span>
                            <span className="mt-3 block font-serif text-lg text-[var(--navy)]">{product.name}</span>
                            <span className="block text-sm tabular-nums text-[var(--charcoal)]">₹{product.price.toLocaleString("en-IN")}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
