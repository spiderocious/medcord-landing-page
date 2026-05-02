import { useEffect, useRef, useState } from 'react';

import { CtaButton } from '@/components/cta-button';
import { SITE } from '@/lib/site';

/**
 * Hero section. Mono caps eyebrow, oversized serif headline, italic body.
 * The only flourish: a single ink rule that grows in from the left after
 * paint. Right-side panel is the rotating "specimen" — three printed scenes
 * that show what the product feels like at a glance.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink bg-paper-grain">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="animate-paper-rise">
          <h1 className="mt-5 font-serif text-[44px] font-medium leading-[1.05] tracking-display text-ink sm:text-[60px]">
            {SITE.tagline}
          </h1>
          <span
            aria-hidden
            className="mt-6 block h-px w-32 origin-left bg-green-700 animate-rule-grow"
          />
          <p className="mt-7 max-w-[58ch] font-serif text-[18px] italic leading-[1.55] text-ink-2 sm:text-[20px]">
            {SITE.hero}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <CtaButton href={SITE.demoFormUrl}>Request a demo</CtaButton>
            <CtaButton href="#modules" variant="secondary" external={false}>
              See the modules
            </CtaButton>
          </div>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-overline text-ink-3">
            5 modules · Multi-tenant · auditable end-to-end
          </p>
        </div>

        <div className="animate-paper-fade">
          <SpecimenRotator />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Rotator
 * ─────────────────────────────────────────────────────────────────────── */

interface SpecimenFrame {
  id: string;
  /** Mono caps eyebrow above the dots. */
  eyebrow: string;
  render: () => React.ReactNode;
}

const FRAMES: ReadonlyArray<SpecimenFrame> = [
  { id: 'checkin', eyebrow: 'Patient check-in · 08:14', render: () => <CheckInSpecimen /> },
  { id: 'banner', eyebrow: 'Open chart · 14:08', render: () => <BannerSpecimen /> },
  { id: 'lab', eyebrow: 'Critical lab · 14:42', render: () => <CriticalLabSpecimen /> },
];

const ROTATE_INTERVAL_MS = 6000;
const FADE_MS = 320;

function SpecimenRotator() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // Auto-rotate. Pauses on hover, when the tab loses focus, or when the
  // user prefers reduced motion. The card stays interactive throughout.
  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined') {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;
    }
    const tick = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % FRAMES.length);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(tick);
  }, [paused]);

  const active = FRAMES[index] ?? FRAMES[0]!;

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Eyebrow + dot indicator. Sits outside the card so the card itself
          stays a clean printed sheet. */}
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-overline text-ink-3">
          {active.eyebrow}
        </span>
        <span className="flex-1" />
        <ol
          className="m-0 flex list-none items-center gap-2 p-0"
          aria-label="Rotating product scenes"
        >
          {FRAMES.map((frame, frameIndex) => {
            const isActive = frame.id === active.id;
            return (
              <li key={frame.id}>
                <button
                  type="button"
                  onClick={() => setIndex(frameIndex)}
                  aria-label={`Show ${frame.eyebrow}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative h-1.5 cursor-pointer rounded-full border-0 transition-all duration-300 ease-out ${
                    isActive ? 'w-7 bg-green-700' : 'w-1.5 bg-ink-4 hover:bg-ink-3'
                  }`}
                />
              </li>
            );
          })}
        </ol>
      </div>

      {/* Cross-fade stage. Each frame is absolutely positioned so they share
          the same footprint and the surrounding hero layout doesn't jump. */}
      <div className="relative">
        {FRAMES.map((frame, frameIndex) => {
          const isActive = frameIndex === index;
          return (
            <div
              key={frame.id}
              aria-hidden={!isActive}
              className={`transition-all duration-300 ease-out ${
                isActive
                  ? 'relative opacity-100 translate-y-0'
                  : 'pointer-events-none absolute inset-0 opacity-0 translate-y-2'
              }`}
              style={{ transitionDuration: `${FADE_MS}ms` }}
            >
              {frame.render()}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Frame 1 · Patient check-in (lands first — strong, clinical, fast)
 * ─────────────────────────────────────────────────────────────────────── */

function CheckInSpecimen() {
  return (
    <div className="border-y-2 border-ink bg-sheet shadow-[0_8px_32px_rgba(24,22,19,0.08)]">
      <div className="flex items-center gap-3 border-b border-hair bg-paper-deep/40 px-5 py-2 font-mono text-[11px] uppercase tracking-overline text-ink-3 sm:px-7">
        <span className="font-bold text-ink">CHECK-IN</span>
        <span>· front desk · 3-N</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-ink-3">
          <span className="block h-1.5 w-1.5 rounded-full bg-green-700" />
          live
        </span>
      </div>
      <div className="px-5 py-5 sm:px-7 sm:py-7">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[12px] uppercase tracking-overline text-ink-3">
            Scanned
          </span>
          <span className="block h-px flex-1 bg-hair" />
          <span className="font-mono text-[11px] tabular-nums text-ink-3">2 sec ago</span>
        </div>

        <h2 className="mt-3 font-serif text-[28px] font-medium leading-[1.05] tracking-display text-ink sm:text-[32px]">
          Chen, Wei-Lin
        </h2>
        <div className="mt-2 font-mono text-[12px] tabular-nums tracking-mono text-ink-3">
          MRN 10293874 · 47 F · DOB 1979-08-22
        </div>

        <p className="m-0 mt-4 font-serif text-[15px] italic leading-[1.45] text-ink-2">
          Card recognised. Pulled the chart from St. Catherine&rsquo;s. Last visit 2026-04-12.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-4 border-t border-hair-soft pt-4">
          <Field label="Arrived" value="08:14" mono />
          <Field label="Reason" value="Follow-up" />
          <Field label="Provider" value="Patel, R MD" />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="inline-flex h-6 items-center rounded-pill border border-green-300 bg-green-50 px-2.5 font-sans text-[11px] font-medium text-green-800">
            Insurance verified
          </span>
          <span className="inline-flex h-6 items-center rounded-pill border border-hair bg-paper-deep/40 px-2.5 font-sans text-[11px] font-medium text-ink-2">
            Forms on file
          </span>
          <span className="inline-flex h-6 items-center rounded-pill border border-warn-bg bg-warn-bg px-2.5 font-sans text-[11px] font-medium text-warn">
            Allergy on chart
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-ink px-5 py-2 font-mono text-[10px] uppercase tracking-overline text-ink sm:px-7">
        <span className="font-bold">QUEUED</span>
        <span className="text-ink-3">· room 312A · 3-N</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-green-800">
          <span className="block h-1.5 w-1.5 rounded-full bg-green-700" />
          ready
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Frame 2 · Patient banner / open chart
 * ─────────────────────────────────────────────────────────────────────── */

function BannerSpecimen() {
  return (
    <div className="border-y-2 border-ink bg-sheet shadow-[0_8px_32px_rgba(24,22,19,0.08)]">
      <div className="flex items-center gap-3 bg-crit px-5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-overline text-white">
        <span className="font-bold">ALLERGY</span>
        <span>Penicillin</span>
        <span className="opacity-80">· anaphylaxis</span>
      </div>
      <div className="px-5 py-5 sm:px-7 sm:py-7">
        <h2 className="m-0 font-serif text-[28px] font-medium leading-[1.05] tracking-display text-ink sm:text-[34px]">
          Adebayo, Olumide
        </h2>
        <div className="mt-2 font-mono text-[12px] tabular-nums tracking-mono text-ink-3">
          64 M · DOB 1962-03-14
        </div>
        <div className="mt-1 font-mono text-[11px] tabular-nums tracking-mono text-ink-3">
          MRN 10458291 · ENC-2026-04-29-1184
        </div>
        <p className="m-0 mt-4 max-w-[42ch] font-serif text-[15px] italic leading-[1.45] text-ink-2">
          &ldquo;Pressure is gone now. Walked the unit twice without symptoms. He&rsquo;d like to
          know when he can go home.&rdquo;
        </p>
        <div className="mt-5 flex flex-wrap gap-5">
          <Reading label="HR" value="76" unit="bpm" />
          <Reading label="BP" value="128/82" />
          <Reading label="SpO₂" value="98" unit="%" />
          <Reading label="Temp" value="98.6" unit="°F" />
        </div>
      </div>
      <div className="flex items-center gap-3 border-t border-ink px-5 py-2 font-mono text-[10px] uppercase tracking-overline text-ink sm:px-7">
        <span className="font-bold">FULL CODE</span>
        <span className="text-ink-3">· 3-N · 312A</span>
        <span className="text-ink-3">· attending Patel, R MD</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Frame 3 · Critical lab result
 * ─────────────────────────────────────────────────────────────────────── */

function CriticalLabSpecimen() {
  return (
    <div className="border-y-2 border-ink bg-sheet shadow-[0_8px_32px_rgba(24,22,19,0.08)]">
      <div className="flex items-center gap-3 border-b border-hair bg-paper-deep/40 px-5 py-2 font-mono text-[11px] uppercase tracking-overline text-ink-3 sm:px-7">
        <span className="font-bold text-ink">LAB RESULT</span>
        <span>· released to chart</span>
        <span className="ml-auto font-mono text-[11px] tabular-nums text-ink-3">14:42</span>
      </div>

      <div className="grid grid-cols-[80px_1fr_180px] items-center gap-6 border-l-[3px] border-l-crit px-5 py-5 sm:px-7">
        <div className="font-mono text-[12px] tabular-nums tracking-mono text-ink-3">TROP-I</div>
        <div>
          <div className="flex items-baseline gap-3">
            <h3 className="m-0 font-serif text-[20px] font-medium tracking-h text-ink">
              Troponin I
            </h3>
            <span className="inline-block rounded-paper border border-crit bg-crit px-1 font-mono text-[10px] font-semibold leading-[14px] text-white">
              !!!
            </span>
          </div>
          <p className="m-0 mt-1 font-serif text-[13px] italic text-ink-3">
            Three-fold above prior. Cardiology paged at 14:42.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-[26px] font-medium tabular-nums tracking-[-0.02em] text-ink">
              2.10
            </span>
            <span className="font-sans text-[11px] tracking-wide text-ink-3">ng/mL</span>
          </div>
          <div className="relative h-[2px] w-[160px] bg-hair">
            <div className="absolute inset-y-0 left-1/4 right-1/4 bg-green-300/60" />
            <span className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-crit" style={{ left: '96%' }} />
          </div>
          <div className="font-mono text-[10px] tabular-nums tracking-mono text-ink-3">
            ref · 0–0.04
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[80px_1fr_180px] items-center gap-6 border-t border-hair-soft px-5 py-4 sm:px-7">
        <div className="font-mono text-[12px] tabular-nums tracking-mono text-ink-3">K</div>
        <div>
          <h3 className="m-0 font-serif text-[16px] font-medium tracking-h text-ink">Potassium</h3>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-[20px] font-medium tabular-nums tracking-[-0.02em] text-ink">
              4.1
            </span>
            <span className="font-sans text-[11px] tracking-wide text-ink-3">mEq/L</span>
          </div>
          <div className="font-mono text-[10px] tabular-nums tracking-mono text-ink-3">
            ref · 3.5–5.0
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-ink px-5 py-2 font-mono text-[10px] uppercase tracking-overline text-ink sm:px-7">
        <span className="font-bold text-crit">CRITICAL</span>
        <span className="text-ink-3">· acknowledged by Patel, R MD</span>
        <span className="text-ink-3">· logged to audit</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Shared sub-bits
 * ─────────────────────────────────────────────────────────────────────── */

function Reading({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div>
      <div className="font-sans text-[11px] font-semibold uppercase tracking-overline text-ink-3">
        {label}
      </div>
      <div className="mt-0.5 font-mono text-[24px] font-medium leading-[0.95] tabular-nums tracking-[-0.02em] text-ink">
        {value}
        {unit ? (
          <span className="ml-1 font-sans text-[10px] tracking-wide text-ink-3">{unit}</span>
        ) : null}
      </div>
    </div>
  );
}

function Field({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div className="font-sans text-[11px] font-semibold uppercase tracking-overline text-ink-3">
        {label}
      </div>
      <div
        className={`mt-1 text-[14px] text-ink ${mono ? 'font-mono tabular-nums' : 'font-serif tracking-h'}`}
      >
        {value}
      </div>
    </div>
  );
}
