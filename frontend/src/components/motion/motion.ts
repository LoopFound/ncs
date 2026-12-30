import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
// Phone address bars resize the viewport while scrolling; that is not a layout change.
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_MOTION = `(min-width: 1024px) and ${MOTION_OK}`;
export const POINTER_MOTION = `(hover: hover) and (pointer: fine) and ${MOTION_OK}`;

/**
 * Calls `run` once, when `el` first scrolls into view. IntersectionObserver rather than ScrollTrigger:
 * it cannot go stale when images, filters or late content move the page. Returns a cleanup function.
 */
export function onceInView(el: Element, run: () => void, rootMargin = "0px 0px -18% 0px") {
    const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        run();
    }, { rootMargin });
    observer.observe(el);
    return () => observer.disconnect();
}

export { gsap, ScrollTrigger, useGSAP };
