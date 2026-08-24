import { profile } from "@/lib/content";
import RequestPath from "./RequestPath";

export default function Hero() {
  return (
    <header id="top" className="relative z-10 pt-[90px] pb-[70px]">
      <div className="shell">
        <div className="font-mono text-[12.5px] tracking-[0.09em] uppercase text-teal mb-6 flex items-center gap-2.5">
          {profile.title}
          <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-teal to-transparent" />
        </div>

        <h1 className="font-display text-[clamp(2.9rem,7.2vw,5.1rem)] leading-[0.98] font-bold tracking-[-0.035em] mb-5">
          {profile.name}
          <span className="block text-[clamp(1.15rem,2.6vw,1.7rem)] font-medium tracking-[-0.02em] mt-4 bg-gradient-to-r from-teal to-violet bg-clip-text text-transparent">
            {profile.tagline}
          </span>
        </h1>

        <p className="text-[clamp(1rem,1.6vw,1.13rem)] text-muted max-w-[600px] mb-3.5">
          Six years of production web applications — <strong className="text-body font-medium">React, Next.js and TypeScript</strong> on the
          front, <strong className="text-body font-medium">Node.js services</strong> behind them. I own REST APIs end to end: service
          architecture, data modeling, transaction handling, testing. Promoted twice on merit.
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-2 my-7 font-mono text-[12.5px] text-dim">
          {profile.meta.map((m) => (
            <span key={m.label} className="flex items-center gap-2">
              <i
                className={`w-[5px] h-[5px] rounded-full bg-teal shrink-0 ${
                  m.live ? "animate-pulseDot" : ""
                }`}
              />
              {m.label}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <a className="btn btn-primary" href="#work">
            See the work
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="w-[15px] h-[15px]">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-[15px] h-[15px]">
              <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
              <path d="m3 6.5 9 6.5 9-6.5" />
            </svg>
            Email me
          </a>
        </div>

        <RequestPath />
      </div>
    </header>
  );
}
