import { stack, stackNote } from "@/lib/content";
import Reveal from "./Reveal";

export default function Stack() {
  return (
    <section id="stack" className="relative z-10 py-[88px] border-t border-line">
      <div className="shell">
        <Reveal><div className="sec-label">Stack</div></Reveal>
        <Reveal delay={55}><h2 className="h2">What I reach for</h2></Reveal>
        <Reveal delay={110}>
          <p className="text-muted max-w-[560px] mb-11">
            TypeScript is the through-line — same language on both sides of the wire.
          </p>
        </Reveal>

        <Reveal delay={165}>
          <div className="grid gap-px bg-line border border-line rounded-2xl overflow-hidden sm:grid-cols-2">
            {stack.map((s) => (
              <div key={s.group} className="bg-surface px-7 py-[26px] hover:bg-surface2 transition-colors duration-250">
                <h4 className="font-mono text-[11.5px] tracking-[0.09em] uppercase text-teal mb-3.5 font-medium">
                  {s.group}
                </h4>
                <p className="text-muted text-[14.5px] leading-[1.75]">{s.items}</p>
              </div>
            ))}
            <div className="bg-surface px-7 py-5 text-sm text-dim sm:col-span-2">{stackNote}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
