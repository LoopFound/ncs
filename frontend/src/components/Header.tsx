"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { label: "Wedding", href: "/wedding" },
    { label: "Kanchipuram", href: "/kanchipuram" },
    { label: "Soft Silk", href: "/soft-silk" },
    { label: "Gift Sarees", href: "/gift-sarees" },
    { label: "Pavadas", href: "/pavadas" },
    { label: "Dupattas", href: "/dupattas" },
    { label: "Men's Corner", href: "/mens-corner" },
    { label: "Materials", href: "/materials" },
];

import { useCart } from "@/context/CartContext";
import SiteSearch from "@/components/SiteSearch";
import { accountLabel, useSession } from "@/context/SessionContext";

export default function Header() {
    const { cartCount } = useCart();
    const { status, user, signOut } = useSession();
    const isSignedIn = status === "signed-in";
    const router = useRouter();
    const pathname = usePathname();

    const handleSignOut = async () => {
        if (await signOut() && pathname.startsWith("/account")) router.push("/");
    };
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!isMobileMenuOpen) return;
        const opener = document.activeElement as HTMLElement | null;
        const behind = [...document.querySelectorAll<HTMLElement>("main, footer")];
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsMobileMenuOpen(false); };
        document.body.style.overflow = "hidden";
        behind.forEach((el) => { el.inert = true; });
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            behind.forEach((el) => { el.inert = false; });
            window.removeEventListener("keydown", onKey);
            opener?.focus();
        };
    }, [isMobileMenuOpen]);

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 ${isScrolled || pathname !== "/"
                    ? "bg-[var(--navy)]/95"
                    : "bg-transparent"
                    } ${isScrolled ? "shadow-[0_6px_24px_rgba(7,19,51,0.25)]" : ""}`}
            >
                <div className="container !max-w-[1760px] flex items-center justify-between h-20 lg:h-24 gap-1 sm:gap-4 xl:gap-8">

                    {/* 1. Logo (Left) */}
                    <Link href="/" className="relative z-50 shrink-0">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            className="flex items-center rounded-[2px] border border-[#D4AF37]/45 bg-[var(--logo-aubergine)] p-1"
                        >
                            <Image
                                src="/logo1.jpg"
                                alt="NCS Santhanam"
                                width={180}
                                height={60}
                                className="h-10 lg:h-14 w-auto object-contain"
                                priority
                            />
                        </motion.div>
                    </Link>

                    {/* 2. Navigation Pill (Center) */}
                    <nav aria-label="Main navigation" className="relative hidden min-w-0 flex-1 items-center justify-center xl:flex">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="relative z-10 flex items-center gap-3 rounded-full bg-[#F5F1E8] px-6 py-3 shadow-lg min-[1700px]:gap-5 min-[1700px]:px-7"
                        >
                            {navItems.map((item, index) => (
                                <div
                                    key={item.href}
                                    className="relative flex items-center group"
                                >
                                    <Link
                                        href={item.href}
                                        aria-current={pathname === item.href ? "page" : undefined}
                                        className={`relative flex items-center whitespace-nowrap py-1 text-[0.58rem] font-bold uppercase tracking-wider transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-[var(--gold)] after:transition-transform after:duration-200 hover:text-[var(--gold-text)] hover:after:scale-x-100 2xl:text-[0.7rem] ${pathname === item.href || pathname.startsWith(`${item.href}/`) ? "text-[var(--gold-text)] after:scale-x-100" : "text-[var(--navy)] after:scale-x-0"}`}
                                    >
                                        {item.label}
                                    </Link>

                                    {/* Separator (except for last item) */}
                                    {index < navItems.length - 1 && (
                                        <span aria-hidden="true" className="ml-3 text-[var(--navy)]/20 min-[1700px]:ml-5">|</span>
                                    )}
                                </div>
                            ))}
                        </motion.div>
                    </nav>

                    {/* 3. Action Buttons (Right) */}
                    <div className="hidden shrink-0 items-center justify-end xl:flex">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="flex items-center gap-4 rounded-full bg-[#F5F1E8] px-5 py-3 shadow-lg 2xl:gap-5 2xl:px-6"
                        >
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                aria-label="Search products"
                                aria-expanded={isSearchOpen}
                                className="flex items-center text-[var(--navy)] hover:text-[var(--gold)] transition-colors"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="m21 21-4.3-4.3" />
                                </svg>
                            </button>
                            <Link
                                href={isSignedIn ? "/account" : "/login"}
                                aria-label={isSignedIn ? "My account" : "Log In to your account"}
                                className="flex items-center gap-2 text-xs uppercase tracking-widest font-medium text-[var(--navy)] hover:text-[var(--gold)] transition-colors"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                                <span className="hidden 2xl:inline">{isSignedIn && user ? accountLabel(user) : "Log In"}</span>
                            </Link>
                            {isSignedIn && (
                                <button
                                    type="button"
                                    onClick={handleSignOut}
                                    aria-label="Sign out"
                                    title="Sign out"
                                    className="flex items-center text-[var(--navy)] hover:text-[var(--gold)] transition-colors"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                        <polyline points="16 17 21 12 16 7" />
                                        <line x1="21" y1="12" x2="9" y2="12" />
                                    </svg>
                                </button>
                            )}
                            <Link
                                href="/cart"
                                className="relative flex items-center gap-2 text-xs uppercase tracking-widest font-medium text-[var(--navy)] hover:text-[var(--gold)] transition-colors"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <path d="M16 10a4 4 0 0 1-8 0" />
                                </svg>
                                <span className="hidden 2xl:inline">Cart</span>
                                <span className="absolute -top-1.5 -right-2 2xl:static w-4 h-4 bg-[var(--gold)] text-[var(--navy)] text-[9px] font-bold flex items-center justify-center rounded-full">{cartCount}</span>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Mobile Search + Menu Buttons */}
                    <button
                        className="relative z-50 ml-auto flex min-h-11 min-w-11 items-center justify-center text-white xl:hidden"
                        onClick={() => { setIsMobileMenuOpen(false); setIsSearchOpen(!isSearchOpen); }}
                        aria-label="Search products"
                        aria-expanded={isSearchOpen}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="m21 21-4.3-4.3" />
                                </svg>
                    </button>
                    <Link
                        href="/cart"
                        onClick={() => { setIsSearchOpen(false); setIsMobileMenuOpen(false); }}
                        aria-label={`Bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
                        className="relative z-50 flex min-h-11 min-w-11 items-center justify-center text-white xl:hidden"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                        {cartCount > 0 && (
                            <span aria-hidden="true" className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--gold)] px-0.5 text-[9px] font-bold text-[var(--navy)]">{cartCount}</span>
                        )}
                    </Link>
                    <button
                        className="relative z-50 -mr-2.5 min-h-11 min-w-11 p-3 xl:hidden"
                        onClick={() => { setIsSearchOpen(false); setIsMobileMenuOpen(!isMobileMenuOpen); }}
                        aria-label="Toggle menu"
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-navigation"
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span
                                className={`block h-[1.5px] transition-all duration-300 ${isMobileMenuOpen
                                    ? "rotate-45 translate-y-2 bg-white"
                                    : (isScrolled ? "bg-white" : "bg-[var(--white)]")
                                    }`}
                            />
                            <span
                                className={`block h-[1.5px] transition-all duration-300 ${isMobileMenuOpen
                                    ? "opacity-0"
                                    : (isScrolled ? "bg-white" : "bg-[var(--white)]")
                                    }`}
                            />
                            <span
                                className={`block h-[1.5px] transition-all duration-300 ${isMobileMenuOpen
                                    ? "-rotate-45 -translate-y-2 bg-white"
                                    : (isScrolled ? "bg-white" : "bg-[var(--white)]")
                                    }`}
                            />
                        </div>
                    </button>
                </div>
                {isSearchOpen && <SiteSearch onNavigate={() => setIsSearchOpen(false)} />}
            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        id="mobile-navigation"
                        className="fixed inset-0 z-40 overflow-y-auto bg-[var(--navy)] xl:hidden"
                    >
                        <nav aria-label="Mobile navigation" className="flex flex-col items-center justify-center min-h-full px-6 pt-28 pb-12 gap-6">
                            {navItems.map((item, index) => (
                                <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    className="flex flex-col items-center gap-4"
                                >
                                    <Link
                                        href={item.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex min-h-11 items-center font-serif text-3xl text-white transition-colors hover:text-[var(--gold)]"
                                    >
                                        {item.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <div className="flex gap-8 border-t border-white/20 pt-6 mt-2 text-sm uppercase tracking-widest text-white">
                                {isSignedIn ? (
                                    <>
                                        <Link href="/account" onClick={() => setIsMobileMenuOpen(false)}>My Account</Link>
                                        <button type="button" onClick={() => { setIsMobileMenuOpen(false); void handleSignOut(); }} className="uppercase tracking-widest">Sign Out</button>
                                    </>
                                ) : (
                                    <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>Log In</Link>
                                )}
                                <Link href="/cart" onClick={() => setIsMobileMenuOpen(false)}>Cart ({cartCount})</Link>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
