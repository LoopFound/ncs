"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "./motion";

const POINTS = 7;
const RADIUS = 140;
const REST = [0, -46, 38, -30, 44, -26, 8];

/** Catmull-Rom through the points, written as cubic Beziers. */
function toPath(points: { x: number; y: number }[]) {
    let d = `M${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
        const [a, b, c, e] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
        d += `C${b.x + (c.x - a.x) / 6} ${b.y + (c.y - a.y) / 6} ${c.x - (e.x - b.x) / 6} ${c.y - (e.y - b.y) / 6} ${c.x} ${c.y}`;
    }
    return d;
}

/** The 404 page's lost thread: it sways, drifts away from the mouse, and pulls straight when `taut`. */
export default function LooseThread({ taut }: { taut: boolean }) {
    const ref = useRef<SVGSVGElement>(null);
    const pull = useRef({ amount: 0 });

    useGSAP(() => {
        const svg = ref.current!;
        const [thread, knot] = [svg.querySelector("path")!, svg.querySelector("circle")!];
        const push = Array.from({ length: POINTS }, () => ({ y: 0, v: 0 }));
        const pointer = { x: -9999, y: -9999 };
        let width = 0;
        let height = 0;

        const draw = (time: number) => {
            const loose = 1 - pull.current.amount;
            // Shallower waves on narrow screens, where the same points sit closer together.
            const depth = Math.min(1, 0.3 + width / 1400);
            const points = push.map((p, i) => {
                const x = width * (0.06 + (0.88 * i) / (POINTS - 1));
                const sway = (REST[i] + Math.sin((time * Math.PI * 2) / 6 + i * 0.9) * 12) * depth;
                const y = height / 2 + sway * loose;
                const dx = x - pointer.x;
                const dy = y - pointer.y;
                const near = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS);
                p.v = (p.v + ((dy < 0 ? -1 : 1) * near * 60 * loose - p.y) * 0.03) * 0.86;
                p.y += p.v;
                return { x, y: y + p.y * loose };
            });
            thread.setAttribute("d", toPath(points));
            knot.setAttribute("cx", String(points[POINTS - 1].x));
            knot.setAttribute("cy", String(points[POINTS - 1].y));
        };
        const measure = () => {
            width = svg.clientWidth;
            height = svg.clientHeight;
            draw(0);
        };
        const resize = new ResizeObserver(measure);
        resize.observe(svg);
        measure();

        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            const move = (e: PointerEvent) => {
                if (e.pointerType !== "mouse") return;
                const box = svg.getBoundingClientRect();
                pointer.x = e.clientX - box.left;
                pointer.y = e.clientY - box.top;
            };
            gsap.ticker.add(draw);
            window.addEventListener("pointermove", move);
            return () => {
                gsap.ticker.remove(draw);
                window.removeEventListener("pointermove", move);
            };
        });
        return () => { resize.disconnect(); mm.revert(); };
    });

    useGSAP(() => {
        gsap.to(pull.current, { amount: taut ? 1 : 0, duration: 0.55, ease: "power3.out", overwrite: true });
    }, [taut]);

    return (
        <svg ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[22rem] -z-10 h-64 w-full overflow-visible lg:top-96" fill="none">
            <path stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" />
            <circle r="5" fill="#8B1E2D" stroke="#D4AF37" strokeWidth="1.5" />
        </svg>
    );
}
