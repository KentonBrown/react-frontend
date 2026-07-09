const reasons = [
  {
    number: '01',
    title: 'Expert Team',
    description:
      'Our engineers and consultants bring years of hands-on experience across diverse industries and technology stacks.',
  },
  {
    number: '02',
    title: 'Agile Delivery',
    description:
      'We follow agile methodologies to deliver incremental value, adapt to changes, and keep you informed every step of the way.',
  },
  {
    number: '03',
    title: 'Client-Centric Approach',
    description:
      'Your success is our priority. We take time to understand your business, goals, and challenges before proposing solutions.',
  },
  {
    number: '04',
    title: 'Quality Assurance',
    description:
      'Rigorous testing and code review processes ensure every deliverable meets the highest standards of quality and reliability.',
  },
  {
    number: '05',
    title: 'Scalable Solutions',
    description:
      'We build with the future in mind — architectures that grow with your business without costly rewrites.',
  },
  {
    number: '06',
    title: 'Transparent Pricing',
    description:
      'No hidden fees or surprise costs. Clear proposals, honest timelines, and open communication throughout the engagement.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32 bg-slate-900/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              Why Choose Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white leading-tight">
              The Try IT Solutions Difference
            </h2>
            <p className="mt-6 text-slate-400 leading-relaxed">
              We combine technical excellence with a genuine commitment to your
              success. Here is what sets us apart from other IT consulting firms.
            </p>

            <div className="mt-10 rounded-2xl border border-brand-500/20 bg-gradient-to-br from-brand-600/10 to-transparent p-8">
              <blockquote className="text-lg text-slate-300 italic leading-relaxed">
                &ldquo;Our mission at Try IT Solutions is to empower businesses
                with technology that delivers measurable results. We partner with
                every client as an extension of their team.&rdquo;
              </blockquote>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand-600/30 flex items-center justify-center text-brand-400 font-semibold text-sm">
                  SP
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Shivam Patels</div>
                  <div className="text-xs text-slate-500">CEO, Try IT Solutions</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((reason) => (
              <div
                key={reason.number}
                className="rounded-xl border border-white/5 bg-slate-850/30 p-6 hover:border-brand-500/20 transition-colors"
              >
                <span className="text-2xl font-bold text-brand-600/40">{reason.number}</span>
                <h3 className="mt-2 text-lg font-semibold text-white">{reason.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
