import { motion } from 'framer-motion';
import { experienceFeatures } from '../data/content';

const ExperienceSection = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="rounded-[2rem] bg-brand text-white p-10 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Learning experience</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            A premium study experience that feels intentional, focused and immediately usable.
          </h2>
          <p className="mt-5 text-slate-100 leading-7">
            Clean modules, clear milestones, and live feedback create a modern path for legal freelancers who want to level up quickly.
          </p>
          <div className="mt-10 space-y-4">
            {experienceFeatures.map((feature) => (
              <div key={feature.title} className="rounded-3xl bg-white/10 p-5">
                <p className="font-semibold text-white">{feature.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate-200">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Module format</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-950">Focused lessons with immediate output</h3>
            <p className="mt-4 text-slate-600 leading-7">
              Every lesson ends with a short drafting exercise or client-ready asset you can adapt for your own practice.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Live support</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-950">Expert guidance on every key draft</h3>
            <p className="mt-4 text-slate-600 leading-7">
              Get targeted coaching inside live sessions, so you learn the nuance of clause drafting and career positioning.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
