import { motion } from 'framer-motion';
import { timelineSteps } from '../data/content';

const CurriculumTimeline = () => {
  return (
    <section id="curriculum" className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Interactive curriculum</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            A timeline built around how legal freelancers actually ship work.
          </h2>
          <p className="mt-5 max-w-xl text-slate-600 leading-7">
            Every module is designed to answer the questions clients ask, remove scope risk, and help you deliver with clarity.
          </p>
        </div>
        <div className="relative">
          <div className="absolute left-5 top-8 h-[calc(100%-2rem)] w-1 rounded-full bg-brand/10" />
          <div className="relative space-y-10">
            {timelineSteps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="relative rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft"
              >
                <span className="absolute left-0 top-6 -ml-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                  {index + 1}
                </span>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-deep">{step.month}</p>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">{step.title}</h3>
                <p className="mt-3 text-slate-600 leading-7">{step.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurriculumTimeline;
