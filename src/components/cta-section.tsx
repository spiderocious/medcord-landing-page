import { CtaButton } from '@/components/cta-button';
import { SITE } from '@/lib/site';

/**
 * Closing CTA. A single sheet centered on a paper-grain band, with the
 * primary action and one clarifying line. The visual end of the page.
 */
export function CtaSection() {
  return (
    <section id="start" className="border-b border-ink bg-paper-grain">
      <div className="mx-auto max-w-[1180px] px-6 py-24 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[680px] border-y-2 border-ink bg-sheet px-6 py-12 text-center sm:px-12 sm:py-16">
          <span className="font-mono text-[11px] uppercase tracking-overline text-ink-3">
            IV · Get started
          </span>
          <h2 className="mt-3 font-serif text-[36px] font-medium leading-[1.05] tracking-display text-ink sm:text-[44px]">
            Run your hospital on MedCord.
          </h2>
          <p className="mx-auto mt-4 max-w-[44ch] font-serif text-[16px] italic leading-[1.55] text-ink-2 sm:text-[17px]">
            The platform is live. Create your workspace and bring your team on in minutes.
          </p>
          <div className="mt-7 flex justify-center">
            <CtaButton href={SITE.appUrl}>Get Started</CtaButton>
          </div>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-overline text-ink-3">
            app.usemedcord.xyz
          </p>
        </div>
      </div>
    </section>
  );
}
