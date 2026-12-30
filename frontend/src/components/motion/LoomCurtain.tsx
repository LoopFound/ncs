/**
 * The once-per-session intro on the homepage: two gold threads meet at the name, then the navy cloth lifts.
 * It is CSS only, and the script below decides before first paint whether it plays, so repeat visits,
 * reduced motion and pages without JavaScript never see it. Rendered by the root layout.
 */
const DECIDE = `try{if(location.pathname==="/"&&!sessionStorage.getItem("ncs_loom_seen")){sessionStorage.setItem("ncs_loom_seen","1");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.loom="play"}}catch(e){}`;

export default function LoomCurtain() {
    return (
        <>
            <script dangerouslySetInnerHTML={{ __html: DECIDE }} />
            <div aria-hidden="true" className="loom-curtain">
                <svg className="loom-thread" preserveAspectRatio="none" viewBox="0 0 100 1"><path d="M0 .5H100" pathLength={1} /></svg>
                <div className="loom-mark">
                    {/* A plain img: 5 KB, and it must paint before hydration. */}
                    <img src="/logo1.jpg" alt="" width={180} height={60} fetchPriority="high" className="mx-auto h-14 w-auto rounded-[2px] border border-[#D4AF37]/45 bg-[var(--logo-aubergine)] object-contain p-1" />
                    <span className="mt-3 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">Kanchipuram</span>
                </div>
                <svg className="loom-thread" preserveAspectRatio="none" viewBox="0 0 100 1"><path d="M100 .5H0" pathLength={1} /></svg>
            </div>
        </>
    );
}
