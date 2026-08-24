import { projects } from "@/lib/content";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="relative z-10 py-[88px] border-t border-line">
      <div className="shell">
        <Reveal><div className="sec-label">Selected work</div></Reveal>
        <Reveal delay={55}><h2 className="h2">Things I owned, not things I touched</h2></Reveal>
        <Reveal delay={110}>
          <p className="text-muted max-w-[560px] mb-11">
            Each of these was mine end to end — architecture through deployment.
          </p>
        </Reveal>

        <div className="grid gap-[18px] md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal
              key={p.title}
              delay={Math.min(i, 4) * 55}
              className={p.feature ? "md:col-span-2" : ""}
            >
              <article
                className={`h-full rounded-2xl bg-surface p-[30px] border transition-all duration-300
                  hover:-translate-y-[3px] hover:bg-surface2 hover:border-lineBright
                  ${p.feature ? "border-lineBright" : "border-line"}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2.5 mb-1.5">
                  <h3 className="font-display text-[1.28rem] font-semibold tracking-[-0.02em]">
                    {p.title}
                  </h3>
                  <span
                    className={`font-mono text-[11.5px] rounded-full px-3 py-[3px] whitespace-nowrap border ${
                      p.feature
                        ? "text-amber border-amber/30"
                        : "text-teal border-teal/[0.28]"
                    }`}
                  >
                    {p.tag}
                  </span>
                </div>

                <div className="font-mono text-[12.5px] text-dim mb-4">{p.role}</div>
                <p className="text-muted text-[15px] mb-[18px]">{p.body}</p>

                {p.details && (
                  <ul className="list-none mb-[18px]">
                    {p.details.map((d) => (
                      <li key={d} className="text-muted text-[14.5px] pl-5 relative mb-2.5">
                        <span className="absolute left-0.5 top-[9px] w-1.5 h-1.5 rounded-[1px] bg-teal/[0.65] rotate-45" />
                        {d}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-[7px]">
                  {p.chips.map((c) => (
                    <span key={c} className="chip">{c}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
