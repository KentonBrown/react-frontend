const services = [
  {
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    ),
    title: 'Custom Software Development',
    description:
      'End-to-end development of web, mobile, and desktop applications using modern frameworks and best practices.',
    features: ['React & Node.js', 'Mobile Apps', 'API Development'],
  },
  {
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    ),
    title: 'IT Consulting',
    description:
      'Strategic technology guidance to align your IT investments with business goals and drive digital transformation.',
    features: ['Tech Strategy', 'Architecture Review', 'Digital Transformation'],
  },
  {
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    ),
    title: 'Cloud Solutions',
    description:
      'Design, migration, and management of cloud infrastructure on AWS, Azure, and Google Cloud Platform.',
    features: ['Cloud Migration', 'DevOps & CI/CD', 'Infrastructure as Code'],
  },
  {
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    ),
    title: 'Database & Data Solutions',
    description:
      'Robust database design, optimization, and data analytics solutions to unlock insights from your data.',
    features: ['Database Design', 'Data Warehousing', 'Business Intelligence'],
  },
  {
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    ),
    title: 'Cybersecurity',
    description:
      'Comprehensive security assessments, implementation, and monitoring to protect your digital assets.',
    features: ['Security Audits', 'Penetration Testing', 'Compliance'],
  },
  {
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
    ),
    title: 'IT Support & Maintenance',
    description:
      'Ongoing technical support, system maintenance, and performance optimization to keep your systems running smoothly.',
    features: ['24/7 Support', 'System Monitoring', 'Performance Tuning'],
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Comprehensive IT Solutions
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            From concept to launch and beyond, we offer a full spectrum of
            technology services tailored to your business needs.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-white/5 bg-slate-900/50 p-8 hover:border-brand-500/30 hover:bg-slate-850/50 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/20 text-brand-400 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {service.icon}
                </svg>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                {service.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
