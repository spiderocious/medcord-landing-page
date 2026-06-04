import { SITE } from '@/lib/site';

/**
 * Walkthrough — the product is live, so instead of routing to a demo form we
 * show the real thing. A single printed sheet framing the owner-overview
 * recording, captioned like a specimen plate. Lazy-loaded; no autoplay.
 */
export function WalkthroughSection() {
  return (
    <section id="demo" className="border-b border-ink bg-paper-grain">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-10 sm:py-24">
        <div className="flex items-end justify-between gap-6 border-b border-ink pb-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-overline text-ink-3">
              III · Walkthrough
            </span>
            <h2 className="mt-2 font-serif text-[30px] font-medium tracking-display text-ink sm:text-[36px]">
              See MedCord at work.
            </h2>
          </div>
          <p className="hidden max-w-[36ch] font-serif text-[14px] italic leading-[1.55] text-ink-2 sm:block">
            A short tour through the owner&rsquo;s overview — the live product, not a mock-up.
          </p>
        </div>

        <figure className="m-0 mt-10">
          <div className="overflow-hidden border-y-2 border-ink bg-sheet shadow-[0_8px_32px_rgba(24,22,19,0.08)]">
            <div className="flex items-center gap-3 border-b border-hair bg-paper-deep/40 px-5 py-2 font-mono text-[11px] uppercase tracking-overline text-ink-3 sm:px-7">
              <span className="font-bold text-ink">OWNER OVERVIEW</span>
              <span>· recorded walkthrough</span>
              <span className="ml-auto inline-flex items-center gap-1.5 text-green-800">
                <span className="block h-1.5 w-1.5 rounded-full bg-green-700" />
                live product
              </span>
            </div>
            <video
              className="block aspect-video w-full bg-ink"
              src={SITE.demoVideoUrl}
              controls
              preload="none"
              playsInline
              poster={SITE.ogImage}
            >
              <p className="p-6 font-serif text-[15px] italic text-ink-2">
                Your browser can&rsquo;t play this video.{' '}
                <a className="underline" href={SITE.demoVideoUrl}>
                  Download the walkthrough
                </a>{' '}
                instead.
              </p>
            </video>
          </div>
          <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-overline text-ink-3">
            Owner overview · full product tour
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
