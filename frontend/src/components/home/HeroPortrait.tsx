"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DESKTOP_MOTION } from "@/components/motion/motion";
import SilkDrape from "@/components/three/SilkDrape";

/** The hero saree photo. Capable desktops get the moving silk plane over it once the page is idle. */
export default function HeroPortrait() {
    const ref = useRef<HTMLDivElement>(null);
    const [silkSrc, setSilkSrc] = useState<string | null>(null);

    useEffect(() => {
        const media = window.matchMedia(DESKTOP_MOTION);
        if (navigator.hardwareConcurrency <= 4) return;
        const image = ref.current!.querySelector("img")!;
        let timer: ReturnType<typeof setTimeout>;
        // Reuses the file the browser already picked for the photo, so there is no second download.
        const sync = () => {
            clearTimeout(timer);
            if (!media.matches) { setSilkSrc(null); return; }
            timer = setTimeout(async () => {
                await image.decode().catch(() => {});
                if (image.currentSrc && media.matches) setSilkSrc(image.currentSrc);
            }, 1500);
        };
        sync();
        media.addEventListener("change", sync);
        return () => { clearTimeout(timer); media.removeEventListener("change", sync); };
    }, []);

    return (
        <div ref={ref} className="absolute inset-0 transition-transform duration-700 hover:scale-[1.015]">
            <Image
                src="/images/hero/hero-main.webp"
                alt="Kanchipuram silk saree"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[50%_32%]"
            />
            {silkSrc && <SilkDrape imageSrc={silkSrc} focus={[0.5, 0.32]} onError={() => setSilkSrc(null)} />}
        </div>
    );
}
