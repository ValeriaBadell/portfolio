"use client";

import { useEffect, useRef, useState } from "react";
import { requestStages } from "@/lib/content";

const START = 130;
const END = 870;
const DUR = 3400;
const HOLD = 1300;

export default function RequestPath() {
  const [x, setX] = useState(START);
  const [reached, setReached] = useState(0);
  const [status, setStatus] = useState("idle");
  const [running, setRunning] = useState(true);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setX(END);
      setReached(requestStages.length);
      setStatus("committed");
      setRunning(false);
      return;
    }

    let t0: number | null = null;
    let phase: "run" | "hold" = "run";

    const frame = (ts: number) => {
      if (t0 === null) t0 = ts;
      const el = ts - t0;

      if (phase === "run") {
        const p = Math.min(el / DUR, 1);
        const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const nx = START + (END - START) * e;
        setX(nx);

        let hit = 0;
        requestStages.forEach((s, i) => {
          if (nx >= s.x - 4) hit = i + 1;
        });
        setReached(hit);
        setStatus(
          hit === 0
            ? "idle"
            : hit === requestStages.length
            ? "committed"
            : requestStages[hit - 1].label.toLowerCase()
        );

        if (p >= 1) {
          phase = "hold";
          t0 = ts;
        }
      } else if (el > HOLD) {
        setX(START);
        setReached(0);
        setStatus("idle");
        phase = "run";
        t0 = ts;
      }

      raf.current = requestAnimationFrame(frame);
    };

    raf.current = requestAnimationFrame(frame);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="mt-16 rounded-2xl border border-line overflow-hidden bg-gradient-to-b from-surface to-surface/40">
      <div className="flex items-center justify-between gap-4 px-4.5 py-3 border-b border-line font-mono text-[11.5px] text-dim tracking-wide">
        <span>
          POST /orders — <span className="text-muted">the path I own</span>
        </span>
        <span>{status}</span>
      </div>

      <svg
        viewBox="0 0 1000 220"
        className="block w-full h-auto"
        role="img"
        aria-label="A request passing through HTTP, service and repository layers into PostgreSQL, then committing a transaction."
      >
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3ED6C0" />
            <stop offset="100%" stopColor="#7C6FF5" />
          </linearGradient>
          <filter id="soft">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        <line x1={START} y1="110" x2={END} y2="110" stroke="#1D2534" strokeWidth="1.5" />
        <line x1={START} y1="110" x2={x} y2="110" stroke="url(#lineGrad)" strokeWidth="2" />

        {requestStages.map((s, i) => {
          const on = i < reached;
          return (
            <g key={s.label}>
              <rect
                x={s.x - 9}
                y={101}
                width={18}
                height={18}
                rx={4}
                fill="#0D111B"
                stroke={on ? "#3ED6C0" : "#2B3547"}
                strokeWidth="1.5"
                transform={`rotate(45 ${s.x} 110)`}
                style={{ transition: "stroke .25s" }}
              />
              <text
                x={s.x}
                y={78}
                textAnchor="middle"
                fill={on ? "#E9EDF5" : "#8A97AE"}
                fontFamily="var(--font-mono), monospace"
                fontSize="12.5"
                letterSpacing=".06em"
                style={{ transition: "fill .25s" }}
              >
                {s.label}
              </text>
              <text
                x={s.x}
                y={152}
                textAnchor="middle"
                fill="#5C6880"
                fontFamily="var(--font-sans), sans-serif"
                fontSize="12"
              >
                {s.sub}
              </text>
            </g>
          );
        })}

        {running && (
          <>
            <circle cx={x} cy={110} r={11} fill="#3ED6C0" opacity={0.35} filter="url(#soft)" />
            <circle cx={x} cy={110} r={5.5} fill="#3ED6C0" />
          </>
        )}
      </svg>
    </div>
  );
}
