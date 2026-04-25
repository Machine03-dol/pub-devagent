export default function AboutPage() {
  return (
    <div className="bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-base font-semibold leading-7 text-brand-400">Our Mission</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Democratizing Software Engineering
          </p>
          <div className="mt-10 space-y-8 text-lg leading-8 text-gray-400">
            <p>
              We believe that the barrier between an idea and a working application should be zero. Software development has become too complex, bogged down by infrastructure, configuration, and boilerplate.
            </p>
            <p>
              DevAgent was founded with a single goal: to build a truly autonomous partner that understands not just syntax, but architecture, deployment, and repair.
            </p>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">The Autonomous Philosophy</h3>
              <p className="mt-4">
                Unlike AI assistants that wait for instructions, DevAgent is proactive. It anticipates needs, verifies its own work, and handles the &ldquo;boring&rdquo; parts of engineering so you can focus on creativity and strategy.
              </p>
            </div>
            <p>
              Based in Tanzania and serving developers globally, we are building the future of software development one autonomous task at a time.
            </p>
          </div>

          <div className="mt-16 border-t border-white/10 pt-10">
            <h3 className="text-sm font-semibold leading-6 text-white">Platform operated by</h3>
            <p className="mt-2 text-base leading-7 text-gray-400">
              DevAgent Platform Team
              <br />
              Innovation Hub
              <br />
              Dar es Salaam, Tanzania
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
