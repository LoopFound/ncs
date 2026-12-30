"use client";

import { useEffect, useSyncExternalStore } from "react";

const KEY = "ncs-loader-seen";
const subscribe = () => () => {};

export default function Loading() {
  const seen = useSyncExternalStore(subscribe, () => sessionStorage.getItem(KEY) !== null, () => false);
  // Marked on leaving, so the first loader stays up for as long as it is needed.
  useEffect(() => () => sessionStorage.setItem(KEY, "1"), []);
  if (seen) return <div className="min-h-[70vh]" />;

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6">
      <div className="mb-4 flex w-full max-w-xl items-center gap-4">
      <svg aria-hidden="true" className="loom-thread" preserveAspectRatio="none" viewBox="0 0 100 1"><path d="M0 .5H100" pathLength={1} /></svg>
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-[var(--gold)]/20 animate-ping opacity-30" />
        {/* Spinning Loom Ring */}
        <div className="w-12 h-12 rounded-full border-2 border-[var(--border)] border-t-[var(--gold)] animate-spin" />
        {/* Core Dot */}
        <div className="w-2.5 h-2.5 rounded-full bg-[var(--navy)]" />
      </div>
      <svg aria-hidden="true" className="loom-thread" preserveAspectRatio="none" viewBox="0 0 100 1"><path d="M100 .5H0" pathLength={1} /></svg>
      </div>
      <p className="font-serif text-lg text-[var(--navy)] tracking-wide">
        Unfolding the Loom...
      </p>
      <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold-text)] font-semibold mt-1">
        NCS Santhanam • Kanchipuram
      </span>
    </div>
  );
}
