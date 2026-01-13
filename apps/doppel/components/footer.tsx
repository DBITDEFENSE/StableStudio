import Link from 'next/link';

import { Button } from '@/components/ui/button';

const footerLinks = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/developers', label: 'Developers' },
  { href: '/intake', label: 'Intake' }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4">
          <p className="text-lg font-semibold text-white">Doppel</p>
          <p className="text-sm text-textMutedDark">Doppel — Your business, duplicated.</p>
          <div className="flex flex-wrap gap-4 text-sm text-textMutedDark">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-aqua">Newsletter</p>
          <p className="text-sm text-textMutedDark">
            Get product updates, playbooks, and launch notes.
          </p>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              aria-label="Email address"
              placeholder="you@company.com"
              className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-textDark placeholder:text-textMutedDark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </div>
    </footer>
  );
}
