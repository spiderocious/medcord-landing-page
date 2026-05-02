import { MODULES } from '@/lib/site';

/**
 * Modules grid. Each card is a paper sheet with a mono number, serif title,
 * body. Hover lifts the sheet a hair and pulls the leading edge to ink — the
 * only state change a clinician would notice.
 */
export function ModulesSection() {
  return (
    <section id="modules" className="border-b border-ink">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-10 sm:py-24">
        <div className="flex items-end justify-between gap-6 border-b border-ink pb-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-overline text-ink-3">
              I · Modules
            </span>
            <h2 className="mt-2 font-serif text-[30px] font-medium tracking-display text-ink sm:text-[36px]">
              Five surfaces, one workspace.
            </h2>
          </div>
          <p className="hidden max-w-[36ch] font-serif text-[14px] italic leading-[1.55] text-ink-2 sm:block">
            Each module is a section of the same app. Walk between them without losing the
            patient.
          </p>
        </div>
        <ul className="mt-10 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((module) => (
            <li
              key={module.id}
              className="group rounded-card border border-sheet-edge bg-sheet p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_12px_28px_rgba(24,22,19,0.06)]"
            >
              <span className="font-mono text-[11px] tabular-nums tracking-mono text-ink-3">
                {module.number}
              </span>
              <h3 className="mt-3 font-serif text-[22px] font-medium tracking-h text-ink">
                {module.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-ink-2">{module.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
