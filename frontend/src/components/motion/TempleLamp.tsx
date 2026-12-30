"use client";

import { useRef } from "react";
import { gsap, POINTER_MOTION, useGSAP } from "./motion";

/** A soft lamp that follows the mouse over a night section and brightens the gold paisleys beneath it. */
export default function TempleLamp() {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const lamp = ref.current!;
        const section = lamp.parentElement!;
        const mm = gsap.matchMedia();
        mm.add(POINTER_MOTION, () => {
            const target = { x: 0, y: 0 };
            const at = { x: 0, y: 0 };
            let running = false;
            const tick = () => {
                at.x += (target.x - at.x) * 0.08;
                at.y += (target.y - at.y) * 0.08;
                lamp.style.setProperty("--mx", `${at.x}px`);
                lamp.style.setProperty("--my", `${at.y}px`);
                if (Math.abs(target.x - at.x) + Math.abs(target.y - at.y) < 0.5) stop();
            };
            const stop = () => { running = false; gsap.ticker.remove(tick); };
            const move = (e: PointerEvent) => {
                const box = section.getBoundingClientRect();
                target.x = e.clientX - box.left;
                target.y = e.clientY - box.top;
                if (!running) { running = true; gsap.ticker.add(tick); }
            };
            const enter = (e: PointerEvent) => {
                move(e);
                at.x = target.x;
                at.y = target.y;
                lamp.style.opacity = "1";
            };
            const leave = () => { lamp.style.opacity = "0"; };
            section.addEventListener("pointerenter", enter);
            section.addEventListener("pointermove", move);
            section.addEventListener("pointerleave", leave);
            return () => {
                stop();
                lamp.style.opacity = "0";
                section.removeEventListener("pointerenter", enter);
                section.removeEventListener("pointermove", move);
                section.removeEventListener("pointerleave", leave);
            };
        });
        return () => mm.revert();
    });

    return <div ref={ref} aria-hidden="true" className="temple-lamp" />;
}
