"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "./motion";

/** Draws the gold thread down a timeline and lights each `[data-node]` as the thread reaches it. */
export default function LoomTimeline({ children, className }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const root = ref.current!;
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            gsap.fromTo("[data-thread]", { strokeDasharray: 1, strokeDashoffset: 1 }, {
                strokeDashoffset: 0,
                ease: "none",
                scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 60%", scrub: 1.1 },
            });
            gsap.utils.toArray<HTMLElement>("[data-milestone]", root).forEach((milestone) => {
                if (milestone.getBoundingClientRect().top < window.innerHeight) return;
                gsap.from(milestone.querySelectorAll(":scope > :not([data-node])"), {
                    opacity: 0,
                    y: 22,
                    duration: 0.85,
                    stagger: 0.08,
                    ease: "power3.out",
                    scrollTrigger: { trigger: milestone, start: "top 82%", once: true },
                });
            });
            gsap.utils.toArray<HTMLElement>("[data-node]", root).forEach((node) => {
                gsap.from(node, {
                    scale: 0.55,
                    opacity: 0.35,
                    duration: 0.85,
                    ease: "power3.out",
                    scrollTrigger: { trigger: node, start: "top 66%", toggleActions: "play none none reverse" },
                });
            });
        });
        return () => mm.revert();
    }, { scope: ref });

    return (
        <div ref={ref} className={`relative ${className ?? ""}`}>
            <svg aria-hidden="true" className="absolute inset-y-0 left-0 h-full w-[2px]" viewBox="0 0 2 100" preserveAspectRatio="none">
                <path data-thread="" d="M1 0V100" pathLength={1} stroke="#D4AF37" strokeWidth="2" />
            </svg>
            {children}
        </div>
    );
}

export function ButtaNode({ className }: { className?: string }) {
    return (
        <svg data-node="" aria-hidden="true" viewBox="0 0 24 24" className={className}>
            <path d="M12 1L22 12 12 23 2 12Z" fill="var(--greige)" stroke="#D4AF37" strokeWidth="2" />
            <path d="M12 7L16.5 12 12 17 7.5 12Z" fill="#8B1E2D" />
        </svg>
    );
}
