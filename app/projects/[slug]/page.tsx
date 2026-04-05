import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/site';

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();

  const nextProject = projects[(projects.findIndex((item) => item.slug === project.slug) + 1) % projects.length];

  return (
    <main className="section-shell">
      <div className="grid gap-4 border-b border-zinc-900 pb-12 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">{project.category}</p>
          <h1 className="mt-4 text-5xl font-semibold">{project.client}</h1>
        </div>
        <div className="space-y-2 text-zinc-400">
          <p>Services: {project.services}</p>
          <p>Year: {project.year}</p>
          <p>Location: {project.location}</p>
          <p>Credits: TIMA Integrated Technologies Pvt Ltd</p>
          <button className="mt-4 rounded-full bg-electric px-5 py-3 text-sm font-medium text-white">View Demo</button>
        </div>
      </div>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">Full-width Images</div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">System Diagrams</div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">Dashboard & Device Mockups</div>
      </section>

      <section className="mt-12 space-y-8">
        <article>
          <h2 className="text-xl font-semibold">Problem</h2>
          <p className="mt-2 text-zinc-400">{project.problem}</p>
        </article>
        <article>
          <h2 className="text-xl font-semibold">System Architecture</h2>
          <p className="mt-2 text-zinc-400">{project.architecture}</p>
        </article>
        <article>
          <h2 className="text-xl font-semibold">Automation Logic</h2>
          <p className="mt-2 text-zinc-400">{project.logic}</p>
        </article>
        <article>
          <h2 className="text-xl font-semibold">Outcome</h2>
          <p className="mt-2 text-zinc-400">{project.outcome}</p>
        </article>
      </section>

      <section className="mt-20 border-t border-zinc-900 pt-10">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">Next Project</p>
        <Link href={`/projects/${nextProject.slug}`} className="mt-3 inline-block text-3xl font-semibold hover:text-electric">
          {nextProject.client}
        </Link>
      </section>
    </main>
  );
}
