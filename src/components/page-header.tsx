import { CtaButton } from '@/components/cta-button';
import { Wordmark } from '@/components/wordmark';
import { SITE } from '@/lib/site';

/**
 * Letterhead-style page header. Wordmark on the left, "Request a demo" on
 * the right. Single ink rule beneath, like every chart-stamp in the system.
 */
export function PageHeader() {
  return (
    <header className="border-b border-ink">
      <div className="mx-auto flex max-w-[1180px] items-center gap-4 px-6 py-5 sm:px-10">
        <Wordmark />
        <div className="flex-1" />
        <CtaButton href={SITE.demoFormUrl}>Request a demo</CtaButton>
      </div>
    </header>
  );
}
