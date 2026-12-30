"use client";

import { useRef, type ReactNode } from "react";
import { gsap, POINTER_MOTION, useGSAP } from "./motion";

interface TiltCardProps {
    children: ReactNode;
    className?: string;
    /** Largest rotation in degrees. */
    max?: number;
    lift?: number;
}

/**
 * Leans a card towards the mouse. Touch and reduced motion get the plain card. A `[data-tilt-image]` inside
 * shifts a few pixels the other way, and --mx/--my drive the .zari-rim light.
 */
export default function TiltCard({ children, className, max = 5.5, lift = 5 }: TiltCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP((_, contextSafe) => {
        const card = ref.current!;
        const mm = gsap.matchMedia();
        mm.add(POINTER_MOTION, () => {
            const settle = { duration: 0.35, ease: "power3.out", overwrite: "auto" } as const;
            const image = card.querySelector("[data-tilt-image]");
            const move = contextSafe!((e: PointerEvent) => {
                const box = card.getBoundingClientRect();
                const x = gsap.utils.clamp(0, 1, (e.clientX - box.left) / box.width);
                const y = gsap.utils.clamp(0, 1, (e.clientY - box.top) / box.height);
                card.style.setProperty("--mx", `${x * 100}%`);
                card.style.setProperty("--my", `${y * 100}%`);
                gsap.to(card, { rotationY: (x - 0.5) * 2 * max, rotationX: (0.5 - y) * 2 * max, y: -lift, transformPerspective: 1100, ...settle });
                if (image) gsap.to(image, { x: (0.5 - x) * 12, y: (0.5 - y) * 12, ...settle });
            });
            const leave = contextSafe!(() => {
                gsap.to(card, { rotationX: 0, rotationY: 0, y: 0, ...settle, clearProps: "transform" });
                if (image) gsap.to(image, { x: 0, y: 0, ...settle, clearProps: "transform" });
            });
            card.addEventListener("pointermove", move);
            card.addEventListener("pointerleave", leave);
            return () => {
                card.removeEventListener("pointermove", move);
                card.removeEventListener("pointerleave", leave);
            };
        });
        return () => mm.revert();
    }, { scope: ref });

    return <div ref={ref} className={className}>{children}</div>;
}

/** A 1px gold line that runs round its positioned parent when the surrounding `.group` is hovered or focused. */
export function GoldTrace() {
    return (
        <svg aria-hidden="true" className="gold-trace pointer-events-none absolute inset-0 z-10 h-full w-full" fill="none">
            <rect x="0.5" y="0.5" width="calc(100% - 1px)" height="calc(100% - 1px)" pathLength={1} stroke="#D4AF37" />
        </svg>
    );
}
