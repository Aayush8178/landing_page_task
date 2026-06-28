import { motion } from 'framer-motion';
import { trustLogos } from '../data/content';

const TrustedBy = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="rounded-[2rem] border border-slate-200 bg-white px-6 py-8 shadow-soft sm:px-10"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Trusted by professionals</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Built for lawyers who want to become the most trusted contract partner.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustLogos.map((logo) => (
              <div key={logo} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-700">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default TrustedBy;
