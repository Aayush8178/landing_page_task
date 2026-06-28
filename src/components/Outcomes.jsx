import { motion } from 'framer-motion';
import { Trophy, ArrowRight, Layers } from 'lucide-react';
import { outcomes } from '../data/content';

const Outcomes = () => {
  return (
    <section id="outcomes" className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="rounded-[2rem] border border-slate-200 bg-brand/5 p-8 shadow-soft sm:p-10">
          <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Course outcomes</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            The outcome is not more theory—it is a confident freelance legal service that delivers measurable value.
          </h2>
          <p className="mt-5 text-slate-600 leading-7">
            This course is organized to help you finish with practical deliverables, a persuasive engagement model, and a better understanding of how to position your expertise.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-brand text-white">
                <ArrowRight className="h-5 w-5" />
              </div>
              <p className="mt-4 font-semibold text-slate-950">Career-ready modules</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">Learn practical systems, not just legal theory.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-brand text-white">
                <Trophy className="h-5 w-5" />
              </div>
              <p className="mt-4 font-semibold text-slate-950">Market-ready deliverables</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">Build documents and proposals that position you as premium counsel.</p>
            </div>
          </div>
        </div>

        <div className="grid gap-5">
          {outcomes.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft"
            >
              <div className="absolute right-0 top-0 h-full w-full bg-brand/5 opacity-0 transition group-hover:opacity-100" />
              <div className="relative">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-brand/10 text-brand">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-4 text-slate-600 leading-7">{item.description}</p>
                <p className="mt-5 text-sm font-semibold text-brand-deep">{item.accent}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Outcomes;
