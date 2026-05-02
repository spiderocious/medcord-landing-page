import { PRINCIPLES } from '@/lib/site';

/**
 * Principles — the design tenets behind the product, written as four
 * one-line claims with a paragraph each. No icons; the typography carries it.
 */
export function PrinciplesSection() {
  return (
    <section id="principles" className="border-b border-ink">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-10 sm:py-24">
        <div className="border-b border-ink pb-5">
          <span className="font-mono text-[11px] uppercase tracking-overline text-ink-3">
            II · Principles
          </span>
          <h2 className="mt-2 font-serif text-[30px] font-medium tracking-display text-ink sm:text-[36px]">
            Calm at the desk. Clear at the bedside.
          </h2>
        </div>
        <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-x-12 gap-y-10 p-0 sm:grid-cols-2">
          {PRINCIPLES.map((principle, index) => (
            <li key={principle.title}>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tabular-nums tracking-mono text-ink-3">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="m-0 font-serif text-[22px] font-medium leading-[1.2] tracking-h text-ink">
                  {principle.title}
                </h3>
              </div>
              <p className="m-0 ml-7 mt-2 max-w-[52ch] text-[14px] leading-[1.65] text-ink-2">
                {principle.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
