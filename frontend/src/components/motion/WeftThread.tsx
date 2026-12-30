"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "./motion";

/** The 2px gold thread along the top of the viewport that tracks reading progress. */
export default function WeftThread() {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add({ smooth: MOTION_OK, still: "(prefers-reduced-motion: reduce)" }, (context) => {
            gsap.fromTo(ref.current, { scaleX: 0 }, {
                scaleX: 1,
                ease: "none",
                scrollTrigger: { start: 0, end: "max", scrub: context.conditions?.smooth ? 0.3 : true },
            });
        });
        return () => mm.revert();
    });

    return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#A67C1A] via-[#D4AF37] to-[#FFF0B8]" />;
}
