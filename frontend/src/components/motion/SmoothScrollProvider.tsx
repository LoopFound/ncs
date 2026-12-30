"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, POINTER_MOTION, ScrollTrigger } from "./motion";

let lenis: Lenis | null = null;

export function scrollToTop() {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
}

/** Weighted wheel scrolling on desktop. Touch devices and reduced motion keep native scrolling. */
export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    useEffect(() => {
        const mm = gsap.matchMedia();
        mm.add(POINTER_MOTION, () => {
            const instance = new Lenis({
                duration: 1.15,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
                allowNestedScroll: true,
                // The mobile menu and open dialogs own the wheel while they are up.
                virtualScroll: () => document.body.style.overflow !== "hidden" && !document.querySelector("dialog[open]"),
            });
            lenis = instance;
            instance.on("scroll", ScrollTrigger.update);
            const tick = (time: number) => instance.raf(time * 1000);
            gsap.ticker.add(tick);
            gsap.ticker.lagSmoothing(0);
            return () => {
                gsap.ticker.remove(tick);
                gsap.ticker.lagSmoothing(500, 33);
                instance.destroy();
                lenis = null;
            };
        });

        // Trigger positions follow the page when images, filters or route content change its height.
        let timer: ReturnType<typeof setTimeout>;
        let height = document.body.offsetHeight;
        const observer = new ResizeObserver(([entry]) => {
            if (Math.abs(entry.contentRect.height - height) < 1) return;
            height = entry.contentRect.height;
            clearTimeout(timer);
            timer = setTimeout(() => ScrollTrigger.refresh(), 200);
        });
        observer.observe(document.body);
        return () => {
            clearTimeout(timer);
            observer.disconnect();
            mm.revert();
        };
    }, []);

    // Drop leftover momentum on navigation, or it would fight Next's own scroll position.
    useEffect(() => {
        lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
    }, [pathname]);

    return <>{children}</>;
}
