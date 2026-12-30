"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "./motion";

/** The zari side borders, unrolling downwards like a pallu as their section scrolls past. */
export default function KorvaiRails() {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            gsap.utils.toArray<HTMLElement>(ref.current!.children).forEach((rail, i) => {
                gsap.fromTo(rail, { clipPath: "inset(0% 0% 100% 0%)" }, {
                    clipPath: "inset(0% 0% 0% 0%)",
                    ease: "none",
                    // The unrolling edge rides just above the bottom of the viewport; the right rail trails slightly.
                    scrollTrigger: { trigger: ref.current, start: "top 88%", end: `bottom ${i ? 90 : 94}%`, scrub: i ? 1.4 : 1.1 },
                });
                gsap.fromTo(rail.querySelector("[data-glint]"), { y: -260 }, {
                    y: () => rail.offsetHeight,
                    ease: "none",
                    scrollTrigger: { trigger: ref.current, start: "top 60%", end: "bottom 40%", scrub: 1.4, invalidateOnRefresh: true },
                });
            });
        });
        return () => mm.revert();
    }, { scope: ref });

    return (
        <div ref={ref} aria-hidden="true" className="korvai-rails">
            {["left", "right"].map((side) => (
                <span key={side} className={`korvai-rail korvai-rail-${side}`}>
                    <span className="korvai-dots" />
                    <span data-glint="" className="korvai-glint" />
                </span>
            ))}
        </div>
    );
}
