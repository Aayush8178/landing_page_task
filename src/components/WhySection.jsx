import { motion } from 'framer-motion';
import { FileText, Briefcase, ShieldCheck } from 'lucide-react';
import { courseReasons } from '../data/content';

const iconMap = {
  FileText: FileText,
  Briefcase: Briefcase,
  ShieldCheck: ShieldCheck
};

const WhySection = () => {
  return (
    <section id="why" className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:px-8 lg:pb-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Why this course</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            A modern learning experience for legal professionals who want meaningful freelance growth.
          </h2>
          <p className="mt-5 max-w-xl text-slate-600 leading-7">
            Instead of reusing generic lessons, this course combines legal strategy, drafting precision and a freelance launch framework to help you win better work and retain high-value clients.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {courseReasons.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand/10 text-brand">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-slate-600 leading-7">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
