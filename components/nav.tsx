import Link from 'next/link';
import { navLinks } from '@/data/site';

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-900/80 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="text-sm uppercase tracking-[0.28em] text-zinc-300">
          Manos Simson T
        </Link>
        <div className="flex items-center gap-5 text-sm text-zinc-400">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-electric">
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
