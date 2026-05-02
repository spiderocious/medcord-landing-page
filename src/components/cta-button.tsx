import { type ReactNode } from 'react';

interface CtaButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  external?: boolean;
}

/**
 * The single primary action: "Request a demo".
 *
 * Color rule (matches the design system):
 *  - `primary`   → apothecary green fill. Green is the system accent for
 *                  interactive/signed/healthy state. The page's CTA uses it.
 *  - `secondary` → ink-outlined, paper background. Acts as the chart-stamp
 *                  affordance — secondary nav links inside the page.
 */
export function CtaButton({ href, children, variant = 'primary', external = true }: CtaButtonProps) {
  const baseClasses =
    'group inline-flex items-center gap-2 rounded-control border px-5 py-2.5 font-sans text-[14px] font-medium tracking-[0.005em] transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-green-700/35';
  const variantClasses =
    variant === 'primary'
      ? 'border-green-700 bg-green-700 text-white hover:border-green-800 hover:bg-green-800'
      : 'border-ink bg-transparent text-ink hover:bg-ink hover:text-paper';

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`${baseClasses} ${variantClasses}`}
    >
      {children}
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}
