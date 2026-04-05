export default function ContactPage() {
  return (
    <main className="section-shell grid gap-12 md:grid-cols-[1.3fr_1fr]">
      <section>
        <h1 className="text-5xl font-semibold md:text-6xl">Let’s start a project together</h1>
        <form className="mt-10 space-y-5" aria-label="Project inquiry form">
          {[
            { label: '1. Name', type: 'text' },
            { label: '2. Email', type: 'email' },
            { label: '3. Organization', type: 'text' }
          ].map((field) => (
            <label key={field.label} className="block text-sm text-zinc-400">
              {field.label}
              <input
                type={field.type}
                className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none ring-electric focus:ring-1"
              />
            </label>
          ))}

          <fieldset className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <legend className="px-2 text-sm text-zinc-400">4. Services Needed</legend>
            <div className="mt-2 grid gap-2 text-sm text-zinc-300 sm:grid-cols-2">
              {['AI Systems', 'Automation', 'SaaS', 'EV / Hardware'].map((service) => (
                <label key={service} className="inline-flex items-center gap-2">
                  <input type="checkbox" className="accent-electric" />
                  {service}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block text-sm text-zinc-400">
            5. Message
            <textarea rows={5} className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none ring-electric focus:ring-1" />
          </label>

          <button className="rounded-full bg-electric px-6 py-3 text-sm font-medium text-white">Send it!</button>
        </form>
      </section>

      <aside className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
        <h2 className="text-xl font-semibold">Contact</h2>
        <div className="mt-4 space-y-2 text-sm text-zinc-400">
          <p>Email: contact@timatechnologies.com</p>
          <p>Phone: +91 90000 00000</p>
          <p>Business: TIMA Integrated Technologies Pvt Ltd</p>
          <p>GST: Placeholder</p>
        </div>
        <footer className="mt-10 border-t border-zinc-800 pt-5 text-xs text-zinc-500">
          <p>Social: LinkedIn · X · Instagram</p>
          <p>Local time: Auto JS ready</p>
          <p>v1.0 KRONOS</p>
        </footer>
      </aside>
    </main>
  );
}
