"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const POLICIES = [
    ["Shipping", "/policies/shipping"],
    ["Returns & Exchange", "/policies/returns"],
    ["Privacy", "/policies/privacy"],
    ["Terms", "/policies/terms"],
];

export default function PolicyNav() {
    const pathname = usePathname();
    return (
        <nav aria-label="Policies" className="pt-header -mb-24 lg:-mb-32 flex flex-wrap justify-center gap-2 px-6">
            {POLICIES.map(([label, href]) => (
                <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`flex min-h-11 items-center rounded-full border px-4 text-xs uppercase tracking-widest ${pathname === href ? "border-[var(--navy)] bg-[var(--navy)] !text-white" : "border-[var(--border-warm)] bg-white text-[var(--navy)]"}`}>
                    {label}
                </Link>
            ))}
        </nav>
    );
}
