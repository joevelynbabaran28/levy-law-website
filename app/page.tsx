export default function StarterWebsite() {
  const practiceAreas = [
    {
      title: "Corporate Law",
      text: "Strategic legal guidance for businesses, founders, and companies navigating structure, governance, compliance, and growth.",
    },
    {
      title: "Criminal Defense",
      text: "Focused, discreet, and assertive representation designed to protect rights, reputation, and long-term outcomes.",
    },
    {
      title: "Immigration Law",
      text: "Clear legal support for individuals, families, and foreign clients handling immigration matters with confidence and precision.",
    },
    {
      title: "Family Law",
      text: "Practical and compassionate counsel for sensitive family matters, delivered with professionalism and care.",
    },
    {
      title: "Contracts",
      text: "Carefully drafted, reviewed, and negotiated agreements that protect your interests and reduce legal risk.",
    },
  ];

  const clientTypes = [
    "Individuals",
    "Businesses",
    "Startups",
    "Foreign Clients",
    "High-Net-Worth Clients",
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-20 border-b border-yellow-700/30 bg-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Levy Law Firm Logo" className="h-10 w-auto" />
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-yellow-500">
                LEVY LAW FIRM
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                David Levy • Attorney at Law
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
            <a href="#about" className="transition hover:text-yellow-400">
              About
            </a>
            <a href="#practice" className="transition hover:text-yellow-400">
              Practice Areas
            </a>
            <a href="#clients" className="transition hover:text-yellow-400">
              Clients
            </a>
            <a href="#contact" className="transition hover:text-yellow-400">
              Contact
            </a>
            <a
              href="#contact"
              className="rounded-full border border-yellow-500 px-4 py-2 text-yellow-400 transition hover:bg-yellow-500 hover:text-black"
            >
              Book Consultation
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(234,179,8,0.18),transparent_35%)]" />
          <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center lg:py-32">
            <div className="relative z-10">
              <p className="mb-4 inline-flex rounded-full border border-yellow-600/40 bg-yellow-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.28em] text-yellow-400">
                Sleek. Strategic. Trusted.
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                Premium legal representation with precision, discretion, and
                strength.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
                Levy Law Firm provides refined legal counsel for individuals,
                businesses, startups, foreign clients, and high-net-worth
                clients. Led by David Levy with 10 years of experience, the
                firm delivers modern legal strategy with a strong and confident
                approach.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-yellow-500 px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
                >
                  Book a Consultation
                </a>
                <a
                  href="tel:+972559845619"
                  className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-white transition hover:border-yellow-500 hover:text-yellow-400"
                >
                  Call Now
                </a>
                <a
                  href="https://wa.me/972559845619"
                  className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold text-white transition hover:border-yellow-500 hover:text-yellow-400"
                >
                  WhatsApp
                </a>
              </div>

              <div className="mt-10 grid gap-6 border-t border-zinc-800 pt-8 sm:grid-cols-3">
                <div>
                  <p className="text-3xl font-semibold text-yellow-400">10+</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Years of Experience
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-yellow-400">5</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Core Practice Areas
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-yellow-400">24/7</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Professional Response Focus
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10">
              <div className="rounded-[2rem] border border-yellow-700/30 bg-zinc-950 p-8 shadow-2xl shadow-yellow-950/20">
                <div className="mb-6 rounded-3xl border border-zinc-800 bg-black p-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-yellow-400">
                    Office
                  </p>
                  <p className="mt-4 text-xl font-medium text-white">
                    Levy Law Firm
                  </p>
                  <p className="mt-3 leading-7 text-zinc-300">
                    Leonardo Da Vinci 14, 3rd Fl
                    <br />
                    Tel-Aviv
                  </p>
                </div>

                <div className="space-y-4 rounded-3xl border border-zinc-800 bg-black p-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-yellow-400">
                      Contact
                    </p>
                    <p className="mt-3 text-zinc-300">
                      attorney@levylaw-il.com
                    </p>
                    <p className="mt-1 text-zinc-300">+972-55-9845619</p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <a
                      href="mailto:attorney@levylaw-il.com"
                      className="rounded-2xl bg-yellow-500 px-4 py-3 text-center text-sm font-semibold text-black transition hover:opacity-90"
                    >
                      Email Firm
                    </a>
                    <a
                      href="https://wa.me/972559845619"
                      className="rounded-2xl border border-yellow-500 px-4 py-3 text-center text-sm font-semibold text-yellow-400 transition hover:bg-yellow-500 hover:text-black"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-7xl px-6 pb-16">
            <div className="overflow-hidden rounded-[2rem] border border-zinc-800">
              <iframe
                src="https://www.google.com/maps?q=Leonardo+Da+Vinci+14,+Tel+Aviv&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              ></iframe>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-zinc-900 bg-zinc-950">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[1fr,1.2fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-yellow-400">
                About the Firm
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
                Modern legal counsel built on credibility, clarity, and results.
              </h2>
            </div>

            <div>
              <p className="text-lg leading-8 text-zinc-300">
                Levy Law Firm is led by David Levy, an attorney with 10 years
                of experience providing high-level legal support across complex
                matters. The firm combines a premium client experience with a
                disciplined, strategic, and corporate-level approach to
                advocacy.
              </p>
              <p className="mt-6 text-lg leading-8 text-zinc-300">
                Whether representing individuals in sensitive legal matters or
                advising companies and startups on critical decisions, the focus
                remains the same: protect your position, reduce risk, and move
                forward with confidence.
              </p>
            </div>
          </div>
        </section>

        <section id="practice" className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.28em] text-yellow-400">
              Practice Areas
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
              Legal services tailored to complex client needs.
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              Clear legal thinking. Strong representation. Premium service
              standards.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {practiceAreas.map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-zinc-800 bg-zinc-950 p-7 transition hover:border-yellow-600/60 hover:shadow-lg hover:shadow-yellow-950/10"
              >
                <div className="mb-5 h-1 w-14 rounded-full bg-yellow-500" />
                <h3 className="text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-zinc-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="clients" className="border-t border-zinc-900 bg-zinc-950">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm uppercase tracking-[0.28em] text-yellow-400">
                Who We Serve
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
                Trusted by clients who require precision and discretion.
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {clientTypes.map((client) => (
                <div
                  key={client}
                  className="rounded-3xl border border-zinc-800 bg-black px-5 py-6 text-center text-sm font-medium text-zinc-200"
                >
                  {client}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
          <div className="rounded-[2rem] border border-yellow-700/30 bg-gradient-to-br from-zinc-950 to-black p-10 shadow-2xl shadow-yellow-950/20 md:p-14">
            <p className="text-sm uppercase tracking-[0.28em] text-yellow-400">
              Contact Levy Law Firm
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
              Take the next step with confidence.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
              Book a consultation, call directly, send a WhatsApp message, or
              reach out by email to discuss your matter in confidence.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <a
                href="tel:+972559845619"
                className="rounded-3xl border border-zinc-800 bg-black p-6 transition hover:border-yellow-500"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-yellow-400">
                  Call
                </p>
                <p className="mt-3 text-xl font-medium text-white">
                  +972-55-9845619
                </p>
              </a>

              <a
                href="mailto:attorney@levylaw-il.com"
                className="rounded-3xl border border-zinc-800 bg-black p-6 transition hover:border-yellow-500"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-yellow-400">
                  Email
                </p>
                <p className="mt-3 text-xl font-medium text-white">
                  attorney@levylaw-il.com
                </p>
              </a>

              <a
                href="https://wa.me/972559845619"
                className="rounded-3xl border border-zinc-800 bg-black p-6 transition hover:border-yellow-500"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-yellow-400">
                  WhatsApp
                </p>
                <p className="mt-3 text-xl font-medium text-white">
                  Message David Levy
                </p>
              </a>

              <div className="rounded-3xl border border-zinc-800 bg-black p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-yellow-400">
                  Office Address
                </p>
                <p className="mt-3 text-xl font-medium text-white">
                  Leonardo Da Vinci 14, 3rd Fl, Tel-Aviv
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}