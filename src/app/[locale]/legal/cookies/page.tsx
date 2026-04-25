export default function CookiesPage() {
  return (
    <div className="bg-ai-terminal py-24 sm:py-32 min-h-screen text-white">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-400">Legal</p>
          <h1 className="mt-4 text-4xl font-black tracking-tighter">Cookie Policy</h1>
          <div className="mt-10 space-y-6 text-gray-300">
            <p>
              DevAgent uses essential cookies for authentication, security, and session
              continuity. We also use limited analytics cookies to measure product quality and
              service reliability.
            </p>
            <p>
              You can disable non-essential cookies in your browser settings. Essential cookies
              required for secure sign-in and platform operation will still be used.
            </p>
            <p>
              For questions about data handling, contact{' '}
              <a className="text-brand-400 hover:underline" href="mailto:security@devagent.ai">
                security@devagent.ai
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
