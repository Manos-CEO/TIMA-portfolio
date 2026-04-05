import Image from 'next/image';
import Link from 'next/link';
import Preloader from '@/components/preloader';
import CTA from '@/components/cta';
import { projects } from '@/data/site';

export default function HomePage() {
  return (
    <main>
      <Preloader />
      <section className="section-shell grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-zinc-400">Founder & CEO, TIMA Integrated Technologies</p>
          <h1 className="mt-6 text-5xl font-semibold leading-tight md:text-7xl">
            Building Automated Empires with AI & Energy
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-zinc-400">
            Founder of TIMA — Scaling AI, EV, and digital infrastructure businesses globally.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/work" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-105">
              View Work
            </Link>
            <Link href="/contact" className="rounded-full border border-zinc-700 px-6 py-3 text-sm text-zinc-200 transition hover:border-electric">
              Start a Project
            </Link>
          </div>
          <p className="mt-8 text-sm text-zinc-500">📍 Located in Madurai, India</p>
        </div>
        <Image
          src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1200&q=80"
          alt="Portrait"
          width={640}
          height={800}
          className="h-[560px] w-full rounded-3xl object-cover grayscale"
        />
      </section>

      <section className="section-shell border-t border-zinc-900">
        <p className="max-w-4xl text-3xl leading-snug text-zinc-200 md:text-5xl">
          I help brands, systems, and businesses scale using AI automation, hardware innovation, and digital infrastructure.
        </p>
      </section>

      <section className="section-shell border-t border-zinc-900">
        <h2 className="mb-8 text-3xl font-semibold">Recent Work</h2>
        <div className="overflow-hidden rounded-2xl border border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-950/80 text-zinc-400">
              <tr>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Services</th>
                <th className="px-6 py-4">Year</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.slug} className="border-t border-zinc-900">
                  <td className="px-6 py-4">{project.client}</td>
                  <td className="px-6 py-4 text-zinc-400">{project.services}</td>
                  <td className="px-6 py-4 text-zinc-500">{project.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-shell border-t border-zinc-900">
        <h2 className="mb-8 text-3xl font-semibold">System Highlights</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {['UI Systems', 'Dashboards', 'Product Renders', 'AI Workflows', 'Hardware Builds', 'Automation Pipelines'].map((item) => (
            <div key={item} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 text-zinc-300 transition hover:border-electric hover:shadow-[0_0_40px_rgba(0,102,255,0.2)]">
              {item}
            </div>
          ))}
        </div>
      </section>

      <CTA />
    </main>
  );
}
