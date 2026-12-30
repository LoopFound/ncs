"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap, MOTION_OK } from "@/components/motion/motion";
import TiltCard from "@/components/motion/TiltCard";
import SilkDrape from "@/components/three/SilkDrape";

const LENS = 160;
const ZOOM = 2.5;

function useMedia(query: string) {
    return useSyncExternalStore(
        (notify) => {
            const media = window.matchMedia(query);
            media.addEventListener("change", notify);
            return () => media.removeEventListener("change", notify);
        },
        () => window.matchMedia(query).matches,
        () => false,
    );
}

interface ProductViewerProps {
    src: string;
    name: string;
    onZoom: () => void;
}

/** The main product photo: studio view with a zari loupe on hover, or the same photo as moving silk. */
export default function ProductViewer({ src, name, onZoom }: ProductViewerProps) {
    const frame = useRef<HTMLDivElement>(null);
    const [silk, setSilk] = useState<{ on: boolean; src: string }>({ on: false, src: "" });
    const [noWebGL, setNoWebGL] = useState(false);
    const canMove = useMedia(MOTION_OK);
    const canHover = useMedia("(hover: hover) and (pointer: fine)");
    const draped = silk.on && canMove;

    const showSilk = () => {
        const image = frame.current?.querySelector("img");
        setSilk({ on: true, src: image?.currentSrc || src });
    };

    const photo = (
        <Image src={src} alt={name} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    );
    const pill = "min-h-11 px-4 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors";

    return (
        <div ref={frame} className="absolute inset-0">
            {draped && noWebGL ? <TiltCard max={5} lift={0} className="absolute inset-0">{photo}</TiltCard> : photo}
            {!draped && (
                <>
                    <button type="button" onClick={onZoom} aria-label="Zoom image" className="peer absolute inset-0 cursor-zoom-in" />
                    {canHover && <ZariLoupe key={src} src={src} frame={frame} smooth={canMove} />}
                </>
            )}
            {draped && !noWebGL && (
                <SilkDrape key={silk.src} imageSrc={silk.src} interactive onError={() => setNoWebGL(true)} className="touch-pan-y" />
            )}
            {canMove && (
                <div role="group" aria-label="Photo view" className="absolute bottom-3 right-3 z-10 flex overflow-hidden rounded-full border border-[#D4AF37]/60 bg-[#071333]/85 text-[#FAF7F0]">
                    <button type="button" aria-pressed={!draped} onClick={() => setSilk({ on: false, src: "" })} className={`${pill} ${draped ? "hover:text-[#E5C158]" : "bg-[#D4AF37] text-[#08153A]"}`}>Studio View</button>
                    <button type="button" aria-pressed={draped} onClick={showSilk} className={`${pill} ${draped ? "bg-[#D4AF37] text-[#08153A]" : "hover:text-[#E5C158]"}`}>3D Silk Drape</button>
                </div>
            )}
        </div>
    );
}

function ZariLoupe({ src, frame, smooth }: { src: string; frame: React.RefObject<HTMLDivElement | null>; smooth: boolean }) {
    const lens = useRef<HTMLDivElement>(null);
    const view = useRef<HTMLDivElement>(null);
    // The enlarged photo is fetched on the first hover, not with the page.
    const [size, setSize] = useState<{ width: number; height: number } | null>(null);
    const [active, setActive] = useState(false);

    useEffect(() => {
        const box = frame.current!;
        const target = { x: 0, y: 0 };
        const at = { x: 0, y: 0 };
        let inside = false;

        const place = () => {
            const ease = smooth ? 0.18 : 1;
            at.x += (target.x - at.x) * ease;
            at.y += (target.y - at.y) * ease;
            if (lens.current) lens.current.style.transform = `translate(${at.x - LENS / 2}px, ${at.y - LENS / 2}px)`;
            if (view.current) view.current.style.transform = `translate(${LENS / 2 - at.x * ZOOM}px, ${LENS / 2 - at.y * ZOOM}px)`;
        };
        const move = (e: PointerEvent) => {
            // Over the view switch there is nothing to inspect.
            const overPhoto = e.pointerType === "mouse" && !(e.target as Element).closest("[role=group]");
            const rect = box.getBoundingClientRect();
            target.x = e.clientX - rect.left;
            target.y = e.clientY - rect.top;
            if (overPhoto && !inside) {
                inside = true;
                at.x = target.x;
                at.y = target.y;
                setSize({ width: rect.width, height: rect.height });
                setActive(true);
                gsap.ticker.add(place);
            } else if (!overPhoto && inside) leave();
        };
        const leave = () => {
            inside = false;
            setActive(false);
            gsap.ticker.remove(place);
        };
        box.addEventListener("pointermove", move);
        box.addEventListener("pointerleave", leave);
        return () => {
            box.removeEventListener("pointermove", move);
            box.removeEventListener("pointerleave", leave);
            gsap.ticker.remove(place);
        };
    }, [frame, smooth]);

    return (
        <>
            <span aria-hidden="true" className={`pointer-events-none absolute left-3 top-3 rounded-full bg-[#071333]/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#FAF7F0] transition-opacity duration-300 ${active ? "opacity-0" : "opacity-100"}`}>
                Hover to inspect zari
            </span>
            {size && (
                <div ref={lens} aria-hidden="true" className={`pointer-events-none absolute left-0 top-0 overflow-hidden rounded-full border-2 border-[#D4AF37] bg-[var(--greige)] shadow-[0_12px_32px_rgba(7,19,51,0.35)] transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"}`} style={{ width: LENS, height: LENS, boxSizing: "border-box" }}>
                    <div ref={view} className="absolute -left-0.5 -top-0.5 max-w-none" style={{ width: size.width * ZOOM, height: size.height * ZOOM }}>
                        <Image src={src} alt="" fill loading="eager" sizes={`${Math.round(size.width * ZOOM)}px`} className="object-cover" />
                    </div>
                </div>
            )}
        </>
    );
}
