import { motion } from 'framer-motion';

const PricingSection = () => {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Pricing</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            One investment for a high-value freelance skill set.
          </h2>
          <p className="mt-5 max-w-xl text-slate-600 leading-7">
            Access expert-led sessions, practical drafting work, and a freelance-ready framework designed to generate more valuable client engagements.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft"
        >
          <div className="rounded-[2rem] bg-slate-50 p-8 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Complete program</p>
            <p className="mt-6 text-5xl font-semibold tracking-tight text-slate-950">₹14,999</p>
            <p className="mt-3 text-slate-600">One-time investment for unlimited lifetime access.</p>
          </div>
          <div className="mt-8 space-y-4">
            {['Premium contract templates', 'Lifetime access', 'Live review sessions', 'Certificate of completion'].map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-brand" />
                <p className="text-slate-700 leading-7">{feature}</p>
              </div>
            ))}
          </div>
          <a href="#top" className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-soft focus-ring">
            Secure your seat
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
