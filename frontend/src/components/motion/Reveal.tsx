"use client";

import { useRef, useState, type ReactNode } from "react";
import { gsap, MOTION_OK, onceInView, useGSAP } from "./motion";

interface RevealGroupProps {
    children: ReactNode;
    className?: string;
    y?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
    /** When this changes, everything still waiting is shown, so filtering never leaves a hidden card. */
    resetKey?: string;
    /** Also animate items already on screen at mount. Only for content below the main image and title. */
    includeVisible?: boolean;
}

/**
 * Raises its `[data-reveal]` descendants in a staggered row as each scrolls into view. Anything already on
 * screen or above it is left alone, so nothing painted disappears again when JavaScript starts.
 * `[data-star]` children light up one by one as their card settles.
 */
export default function RevealGroup({ children, className, y = 28, duration = 0.8, stagger = 0.11, ease = "power3.out", resetKey = "", includeVisible = false }: RevealGroupProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [initialKey] = useState(resetKey);
    const [settled, setSettled] = useState(false);
    if (!settled && resetKey !== initialKey) setSettled(true);

    useGSAP(() => {
        if (settled) return;
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", ref.current).filter((el) => includeVisible || el.getBoundingClientRect().top > window.innerHeight);
            if (!items.length) return;
            const small = window.innerWidth < 768;
            gsap.set(items, { opacity: 0, y: small ? Math.min(y, 22) : y });
            const stars = items.flatMap((item) => [...item.querySelectorAll("[data-star]")]);
            if (stars.length) gsap.set(stars, { opacity: 0.2 });

            const observer = new IntersectionObserver((entries) => {
                const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target);
                if (!entering.length) return;
                entering.forEach((el, i) => {
                    observer.unobserve(el);
                    const delay = i * stagger;
                    gsap.to(el, { opacity: 1, y: 0, duration, delay, ease, clearProps: "opacity,transform,translate,rotate,scale" });
                    const own = el.querySelectorAll("[data-star]");
                    if (own.length) gsap.to(own, { opacity: 1, duration: 0.3, stagger: 0.06, delay: delay + duration * 0.6 });
                });
            }, { rootMargin: "0px 0px -8% 0px" });
            items.forEach((el) => observer.observe(el));
            return () => observer.disconnect();
        });
        return () => mm.revert();
    }, { scope: ref, dependencies: [settled], revertOnUpdate: true });

    return <div ref={ref} className={className}>{children}</div>;
}

/** Unrolls a photo downwards, like cloth leaving the loom beam. The frame keeps its size throughout. */
export function ClothUnroll({ children, className }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const frame = ref.current!;
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            if (frame.getBoundingClientRect().top < window.innerHeight * 0.6) return;
            const cloth = frame.firstElementChild!;
            gsap.set(cloth, { clipPath: "inset(0% 0% 100% 0%)" });
            gsap.set(cloth.firstElementChild, { scale: 1.08 });
            return onceInView(frame, () => {
                gsap.to(cloth, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "power3.out", clearProps: "clipPath" });
                gsap.to(cloth.firstElementChild, { scale: 1, duration: 1.15, ease: "power3.out", clearProps: "transform,translate,rotate,scale" });
            });
        });
        return () => mm.revert();
    }, { scope: ref });

    return (
        <div ref={ref} className={className}>
            <div className="absolute inset-0 overflow-hidden"><div className="absolute inset-0">{children}</div></div>
        </div>
    );
}

/** A gold rule that draws itself when it scrolls into view. Set the origin with a Tailwind class. */
export function DrawnRule({ className, duration = 1, delay = 0 }: { className: string; duration?: number; delay?: number }) {
    const ref = useRef<HTMLSpanElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            gsap.set(ref.current, { scaleX: 0 });
            // Observed through the parent: a rule scaled to nothing has no area of its own to see.
            return onceInView(ref.current!.parentElement!, () => {
                gsap.to(ref.current, { scaleX: 1, duration, delay, ease: "power3.out" });
            }, "0px 0px -4% 0px");
        });
        return () => mm.revert();
    });

    return <span ref={ref} aria-hidden="true" className={`block ${className}`} />;
}
