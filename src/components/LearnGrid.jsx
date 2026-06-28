import { motion } from 'framer-motion';
import { learningCards } from '../data/content';

const LearnGrid = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-soft sm:p-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">What you will learn</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Learn the exact skills that make legal clients pay a premium for contracts.
            </h2>
            <p className="mt-5 max-w-xl text-slate-600 leading-7">
              The curriculum is intentionally crafted to move from strong legal structure to compelling freelance delivery, with repeated practice on real-world issues.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {learningCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[2rem] bg-white p-6 shadow-soft"
              >
                <p className="text-lg font-semibold text-slate-950">{card.title}</p>
                <p className="mt-3 text-slate-600 leading-7">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearnGrid;
