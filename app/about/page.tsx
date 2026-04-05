import CTA from '@/components/cta';

export default function AboutPage() {
  return (
    <main className="section-shell">
      <h1 className="text-5xl font-semibold md:text-6xl">Engineering scalable systems that generate wealth.</h1>
      <section className="mt-10 max-w-4xl text-zinc-300">
        <p>
          I am Manos Simson T, Founder of TIMA Integrated Technologies Pvt Ltd, focused on AI systems, EV infrastructure,
          automation pipelines, and crypto-energy systems.
        </p>
      </section>

      <section className="mt-14 grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-zinc-800 bg-zinc-950 p-7">
          <h2 className="text-xl font-semibold">Design</h2>
          <ul className="mt-3 space-y-1 text-zinc-400">
            <li>UI/UX Systems</li>
            <li>Branding</li>
            <li>Product Interfaces</li>
          </ul>
        </article>
        <article className="rounded-2xl border border-zinc-800 bg-zinc-950 p-7">
          <h2 className="text-xl font-semibold">Development</h2>
          <ul className="mt-3 space-y-1 text-zinc-400">
            <li>SaaS platforms</li>
            <li>AI tools</li>
            <li>Automation systems</li>
          </ul>
        </article>
        <article className="rounded-2xl border border-zinc-800 bg-zinc-950 p-7">
          <h2 className="text-xl font-semibold">Full Stack Execution</h2>
          <ul className="mt-3 space-y-1 text-zinc-400">
            <li>Idea → System → Revenue</li>
            <li>Infra + Scaling</li>
          </ul>
        </article>
      </section>

      <section className="mt-14 border-t border-zinc-900 pt-10">
        <h2 className="text-2xl font-semibold">Recognition</h2>
        <ul className="mt-4 space-y-2 text-zinc-400">
          <li>Founder & CEO — TIMA</li>
          <li>Multi-domain tech builder</li>
          <li>System architect across AI, EV, cloud</li>
        </ul>
      </section>

      <CTA />
    </main>
  );
}
