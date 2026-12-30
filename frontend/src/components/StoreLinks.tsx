import Link from "next/link";

// Secondary ways forward on error and empty states.
export default function StoreLinks() {
    return (
        <p className="mt-6 flex justify-center gap-6 text-xs uppercase tracking-widest text-[var(--navy)]">
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp Concierge</a>
            <Link href="/shop" className="underline underline-offset-4">Shop</Link>
        </p>
    );
}
