"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { SilkDrapeCanvasProps } from "./SilkDrapeCanvas";

const SilkDrapeCanvas = dynamic(() => import("./SilkDrapeCanvas"), { ssr: false });

/** Fades the silk plane in over the photo once its first frame is painted. three.js loads only when this mounts. */
export default function SilkDrape({ onError, className = "", ...props }: Omit<SilkDrapeCanvasProps, "onReady"> & { className?: string }) {
    const [ready, setReady] = useState(false);
    return (
        <div className={`absolute inset-0 transition-opacity duration-[450ms] ${ready ? "opacity-100" : "opacity-0"} ${className}`}>
            <SilkDrapeCanvas {...props} onReady={() => setReady(true)} onError={onError} />
        </div>
    );
}
