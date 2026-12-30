"use client";

import { useId, useRef, type ReactNode } from "react";
import { DESKTOP_MOTION, gsap, MOTION_OK, onceInView, useGSAP } from "./motion";

export type TextileVariant = "temple" | "paisley" | "butta" | "lotus" | "kattam" | "night";

const GOLD = "#A67C1A";
const CRIMSON = "#8B1E2D";
const PAISLEY = "M0-16C10-16 15-6 12 4 9 13-1 17-8 12-13 8-12 1-6 0-1-1 1-4 0-16Z";
const PAISLEY_CURL = "M3-7C7-5 8 0 6 4 4 8-1 9-4 7";
const BUTTA = "M0-12C5-6 7-3 7 0S5 6 0 12C-5 6-7 3-7 0S-5-6 0-12Z";
const BUTTA_LEAVES = "M-9-5l-4 5 4 5zM9-5l4 5-4 5z";
const PAISLEY_SPOTS = ["translate(30 30)", "translate(90 90) scale(-1 1)"];

const line = (d: string) => <path key={d} data-draw="" pathLength={1} d={d} />;
const paisleys = PAISLEY_SPOTS.map((transform) => (
    <g key={transform} transform={transform}>{line(PAISLEY)}{line(PAISLEY_CURL)}</g>
));

/**
 * The same tiles as the --motif-* backgrounds in globals.css, as live SVG so strokes can be drawn and
 * planes can move apart. `drift` is the distance in px a plane travels while its section is on screen.
 * Keep coordinates and opacities in step with globals.css.
 */
const TILES: Record<TextileVariant, { width: number; height: number; planes: { drift?: number; art: ReactNode }[] }> = {
    temple: {
        width: 96, height: 72,
        planes: [{
            art: (
                <>
                    <g stroke={GOLD} strokeOpacity=".17">{["M0 71.5h96", "M12 71L48 25 84 71", "M48 25v-9"].map(line)}</g>
                    <g stroke={CRIMSON} strokeOpacity=".13">{line("M26 71L48 43 70 71")}</g>
                    <circle cx="48" cy="13" r="2.5" fill={GOLD} fillOpacity=".3" />
                    <circle cx="48" cy="62" r="2.5" fill={CRIMSON} fillOpacity=".25" />
                </>
            ),
        }],
    },
    paisley: {
        width: 120, height: 120,
        planes: [
            { drift: -24, art: <g stroke={GOLD} strokeOpacity=".32">{paisleys}</g> },
            { drift: 18, art: PAISLEY_SPOTS.map((t) => <circle key={t} transform={t} cx="-3" cy="5" r="1.6" fill={CRIMSON} fillOpacity=".4" />) },
        ],
    },
    butta: {
        width: 96, height: 96,
        planes: [{
            drift: -16,
            art: (
                <>
                    <g fill={CRIMSON} fillOpacity=".17">
                        {[24, 72].map((at) => <path key={at} transform={`translate(${at} ${at})`} d={BUTTA + BUTTA_LEAVES} />)}
                    </g>
                    <g fill={GOLD} fillOpacity=".35"><circle cx="72" cy="24" r="2" /><circle cx="24" cy="72" r="2" /></g>
                </>
            ),
        }],
    },
    lotus: {
        width: 120, height: 120,
        planes: [{
            art: (
                <>
                    <g stroke={GOLD} strokeOpacity=".17">{line("M60 0C60 30 120 30 120 60 120 90 60 90 60 120 60 90 0 90 0 60 0 30 60 30 60 0Z")}</g>
                    <g transform="translate(60 60)">
                        <g data-breathe="" fill={CRIMSON} fillOpacity=".06" stroke={CRIMSON} strokeOpacity=".13">
                            {[0, 60, 120, 180, 240, 300].map((deg) => <path key={deg} transform={`rotate(${deg})`} d="M0 0C6-6 6-13 0-19-6-13-6-6 0 0Z" />)}
                        </g>
                    </g>
                </>
            ),
        }],
    },
    kattam: {
        width: 64, height: 64,
        planes: [{
            art: (
                <>
                    <g stroke={GOLD} strokeOpacity=".12">{["M0 .5h64", "M0 4.5h64", "M.5 0v64", "M4.5 0v64"].map(line)}</g>
                    <path d="M34.5 28l6.5 6.5-6.5 6.5-6.5-6.5z" fill={CRIMSON} fillOpacity=".1" />
                </>
            ),
        }],
    },
    night: {
        width: 120, height: 120,
        planes: [{
            drift: -15,
            art: (
                <>
                    <g stroke="#D4AF37" strokeOpacity=".16">{paisleys}</g>
                    <g fill="#C2185B" fillOpacity=".45"><circle cx="90" cy="30" r="1.6" /><circle cx="30" cy="90" r="1.6" /></g>
                </>
            ),
        }],
    },
};

const BLEED = 24;
// The temple triangles are drawn row by row, so the first rows are tiles of their own; the last one repeats on down.
const TEMPLE_ROWS = 14;

interface TextileLayerProps {
    variant: TextileVariant;
    /** Matches .motif-soft: a calmer pattern behind text. */
    soft?: boolean;
}

/** Sits behind the content of a `.textile-live` parent, which gives up its own background pattern. */
export default function TextileLayer({ variant, soft = false }: TextileLayerProps) {
    const id = useId();
    const ref = useRef<HTMLDivElement>(null);
    const { width, height, planes } = TILES[variant];
    // .textile-night tiles from the left edge, the cream motifs from the centre.
    const rows = variant === "temple" ? TEMPLE_ROWS : 1;
    const centred = variant !== "night";

    useGSAP(() => {
        const root = ref.current!;
        const mm = gsap.matchMedia();

        mm.add(MOTION_OK, () => {
            const strokes = root.querySelectorAll("[data-draw]");
            if (!strokes.length || variant === "night") return;
            // Phones keep the lotus still, so long pages stay light.
            if (variant === "lotus" && window.innerWidth < 768) return;
            gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
            return onceInView(root, () => {
                gsap.to(strokes, { strokeDashoffset: 0, duration: 1.4, stagger: variant === "temple" ? { each: 0.09, from: "start", grid: [rows, strokes.length / rows], axis: "y" } : 0.08, ease: "power2.out", clearProps: "strokeDasharray,strokeDashoffset" });
            });
        });

        mm.add({ wide: DESKTOP_MOTION, narrow: `(max-width: 1023.98px) and ${MOTION_OK}` }, (context) => {
            const scrollTrigger = { trigger: root, start: "top bottom", end: "bottom top", scrub: 1.2 };
            // Page-length layers stay put: moving one would hold a very large texture in memory.
            if (root.offsetHeight < 3000) gsap.utils.toArray<SVGElement>("[data-drift]", root).forEach((plane) => {
                // One shared, gentler plane on phones.
                const half = (context.conditions?.wide ? Number(plane.dataset.drift) : -12) / 2;
                gsap.fromTo(plane, { y: -half }, { y: half, ease: "none", scrollTrigger });
            });
            if (context.conditions?.wide) {
                const rosettes = root.querySelectorAll("[data-breathe]");
                if (rosettes.length) gsap.fromTo(rosettes, { scale: 0.97 }, { scale: 1.03, svgOrigin: "0 0", ease: "none", scrollTrigger });
            }
        });
        return () => mm.revert();
    }, { scope: ref, dependencies: [variant] });

    return (
        <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${soft ? "opacity-65" : ""}`}>
            {planes.map((plane, i) => (
                <svg
                    key={i}
                    data-drift={plane.drift}
                    className="absolute left-0 w-full"
                    style={{ top: -BLEED, height: `calc(100% + ${BLEED * 2}px)` }}
                    fill="none"
                >
                    <defs>
                        {Array.from({ length: rows }, (_, row) => (
                            <pattern key={row} id={`${id}-${i}-${row}`} patternUnits="userSpaceOnUse" x={centred ? -width / 2 : 0} y={BLEED} width={width} height={height}>
                                {plane.art}
                            </pattern>
                        ))}
                    </defs>
                    <svg x={centred ? "50%" : 0} overflow="visible">
                        {Array.from({ length: rows }, (_, row) => (
                            <rect
                                key={row}
                                x={centred ? -4000 : 0}
                                y={row ? BLEED + row * height : 0}
                                width="8000"
                                height={row === rows - 1 ? "100%" : height + (row ? 0 : BLEED)}
                                fill={`url(#${id}-${i}-${row})`}
                            />
                        ))}
                    </svg>
                </svg>
            ))}
        </div>
    );
}
