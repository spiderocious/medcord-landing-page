import { SITE } from '@/lib/site';

interface WordmarkProps {
  className?: string;
}

/**
 * MedCord wordmark — serif title with a mono volume mark beneath. Used in the
 * top header and the footer.
 */
export function Wordmark({ className }: WordmarkProps) {
  return (
    <div className={className}>
      <span className="block font-serif text-[20px] font-medium leading-none tracking-display text-ink">
        {SITE.name}
      </span>
    </div>
  );
}
