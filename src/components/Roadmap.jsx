import { motion } from 'framer-motion';
import { roadmap } from '../data/content';

const Roadmap = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <div className="rounded-[2rem] border border-slate-200 bg-brand/5 p-8 shadow-soft sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Freelancing roadmap</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              From drafting fundamentals to retained freelance services.
            </h2>
            <p className="mt-5 max-w-xl text-slate-600 leading-7">
              This roadmap helps you frame the course as a career transition, not just a one-time training.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {roadmap.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[2rem] bg-white p-6 shadow-soft"
              >
                <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Step {index + 1}</p>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-slate-600 leading-7">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
