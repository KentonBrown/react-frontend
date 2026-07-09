export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-slate-900/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              About Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white leading-tight">
              Your Trusted Partner in Digital Innovation
            </h2>
            <p className="mt-6 text-slate-400 leading-relaxed">
              Try IT Solutions is a full-service IT consulting and software
              development agency headquartered in Sugar Land, Texas. We help
              businesses of all sizes navigate complex technology challenges
              and turn ambitious ideas into reliable, scalable software products.
            </p>
            <p className="mt-4 text-slate-400 leading-relaxed">
              Founded and led by CEO <span className="text-white font-medium">Shivam Patels</span>,
              our team of experienced engineers, architects, and consultants
              brings deep expertise across modern technology stacks, cloud
              platforms, and enterprise systems. We believe in transparent
              communication, agile delivery, and building long-term partnerships
              with our clients.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {[
                { title: 'Mission', desc: 'Empower businesses through innovative, reliable technology solutions.' },
                { title: 'Vision', desc: 'Be the most trusted IT partner for organizations seeking digital excellence.' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/5 bg-slate-850/50 p-6"
                >
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-850 to-slate-900 p-8 lg:p-10 shadow-2xl">
              <div className="space-y-6">
                {[
                  {
                    icon: (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    ),
                    title: 'Custom Software Development',
                    desc: 'Tailored applications built to your exact specifications.',
                  },
                  {
                    icon: (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                    ),
                    title: 'Cloud & Infrastructure',
                    desc: 'Scalable cloud architecture and DevOps practices.',
                  },
                  {
                    icon: (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    ),
                    title: 'Security & Compliance',
                    desc: 'Enterprise-grade security built into every solution.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-600/20 text-brand-400">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        {item.icon}
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-brand-600/10 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
