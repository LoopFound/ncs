"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, onceInView, useGSAP } from "./motion";

/** Rolls the number inside `value` ("10,000+", "100% Pure") up from zero. Screen readers get the final text. */
export default function CountUp({ value, duration = 1.35, delay = 0 }: { value: string; duration?: number; delay?: number }) {
    const ref = useRef<HTMLSpanElement>(null);

    useGSAP(() => {
        const el = ref.current!;
        const match = value.match(/[\d,]+/);
        if (!match) return;
        const target = Number(match[0].replace(/,/g, ""));
        const show = (n: number) => { el.textContent = value.replace(match[0], Math.round(n).toLocaleString("en-US")); };
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            const counter = { n: 0 };
            show(0);
            const stop = onceInView(el, () => {
                gsap.to(counter, { n: target, duration, delay, ease: "power2.out", onUpdate: () => show(counter.n) });
            }, "0px 0px -5% 0px");
            return () => { stop(); el.textContent = value; };
        });
        return () => mm.revert();
    }, { dependencies: [value] });

    return (
        <>
            <span ref={ref} aria-hidden="true" className="tabular-nums">{value}</span>
            <span className="sr-only">{value}</span>
        </>
    );
}
