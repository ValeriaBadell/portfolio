import { roles } from "@/lib/content";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-[88px] border-t border-line">
      <div className="shell">
        <Reveal><div className="sec-label">Experience</div></Reveal>
        <Reveal delay={55}><h2 className="h2">Six years, two promotions</h2></Reveal>
        <Reveal delay={110}>
          <p className="text-muted max-w-[560px] mb-11">
            Junior to mid-level, then consultant to senior — both on merit.
          </p>
        </Reveal>

        <div className="relative pl-[30px]">
          <span className="absolute left-[5px] top-2 bottom-2 w-px bg-gradient-to-b from-teal via-violet to-transparent" />

          {roles.map((r, i) => (
            <Reveal key={r.title} delay={Math.min(i, 4) * 55}>
              <div className="relative pb-10 last:pb-0">
                <span
                  className={`absolute -left-[29px] top-[7px] w-[11px] h-[11px] rounded-full bg-ink border-2 ${
                    r.current ? "border-teal" : "border-lineBright"
                  }`}
                />
                <div className="font-mono text-xs text-dim mb-1.5">{r.date}</div>

                {r.promo && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber border border-amber/[0.28] rounded-full px-2.5 py-0.5 mb-3">
                    ↑ {r.promo}
                  </span>
                )}

                <h3 className="font-display text-[1.16rem] font-semibold tracking-[-0.02em] mb-0.5">
                  {r.title}
                </h3>
                <div className="text-sm text-teal mb-3">{r.company}</div>

                {r.points && (
                  <ul className="list-none">
                    {r.points.map((p) => (
                      <li key={p} className="text-muted text-[14.5px] pl-4 relative mb-2">
                        <span className="absolute left-0 top-[10px] w-[5px] h-px bg-dim" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
