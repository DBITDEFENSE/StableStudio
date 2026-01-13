import Link from 'next/link';

import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/developers', label: 'Developers' },
  { href: '/intake', label: 'Start Intake' }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-white">
          Doppel<span className="text-aqua">.</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-textMutedDark md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="secondary" className="hidden md:inline-flex">
            <Link href="/intake">Start Intake</Link>
          </Button>
          <Button asChild>
            <Link href="/intake?demo=true">Get a Demo</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
