import Link from 'next/link';
import CTA from '@/components/cta';
import { projects } from '@/data/site';

const filters = ['Manufacturing Technologies', 'AI Systems', 'Development', 'Hardware / EV', 'Automation'];

export default function WorkPage() {
  return (
    <main className="section-shell">
      <h1 className="text-5xl font-semibold md:text-6xl">Creating next level digital products</h1>

      <div className="mt-10 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button key={filter} className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition hover:border-electric">
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-8 flex gap-3 text-sm text-zinc-400">
        <button className="rounded-full bg-zinc-900 px-4 py-2">List View</button>
        <button className="rounded-full border border-zinc-700 px-4 py-2">Grid View</button>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-950/80 text-zinc-400">
            <tr>
              <th className="px-6 py-4">Client</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Services</th>
              <th className="px-6 py-4">Year</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.slug} className="border-t border-zinc-900 transition hover:bg-zinc-950/70">
                <td className="px-6 py-5 font-medium">
                  <Link href={`/projects/${project.slug}`} className="hover:text-electric">
                    {project.client}
                  </Link>
                </td>
                <td className="px-6 py-5 text-zinc-400">{project.location}</td>
                <td className="px-6 py-5 text-zinc-400">{project.services}</td>
                <td className="px-6 py-5 text-zinc-500">{project.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="group rounded-2xl border border-zinc-800 bg-zinc-950 p-7 transition hover:border-electric">
            <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">{project.category}</p>
            <h3 className="mt-3 text-2xl font-semibold transition group-hover:text-electric">{project.client}</h3>
          </Link>
        ))}
      </div>

      <CTA />
    </main>
  );
}
