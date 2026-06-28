import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { stats } from '../data/content';

const StatsSection = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-10">
        <div className="grid gap-10 lg:grid-cols-4">
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 text-center"
            >
              <p className="text-4xl font-semibold text-slate-950">
                <CountUp end={item.value} duration={2.2} />+
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
