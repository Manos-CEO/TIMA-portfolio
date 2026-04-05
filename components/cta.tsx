import Link from 'next/link';

export default function CTA() {
  return (
    <section className="mt-24">
      <div className="curved-divider" />
      <div className="bg-surface">
        <div className="section-shell flex flex-col items-start gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-zinc-400">Global collaborations open</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Let’s build something scalable.</h2>
            <p className="mt-3 text-zinc-400">Available for high-value projects. Limited client slots.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact" className="rounded-full bg-electric px-6 py-3 text-sm font-medium text-white transition hover:scale-105">
              Start a Project
            </Link>
            <Link href="/contact" className="rounded-full border border-zinc-700 px-6 py-3 text-sm text-zinc-200 transition hover:border-electric">
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
