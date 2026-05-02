import { Wordmark } from '@/components/wordmark';
import { SITE } from '@/lib/site';

export function PageFooter() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-4 px-6 py-10 sm:flex-row sm:items-end sm:px-10">
        <Wordmark />
        <div className="flex-1" />
        <div className="font-mono text-[10px] uppercase leading-[1.7] tracking-overline text-ink-3">
          <span className="block">© {year} {SITE.productLine}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
