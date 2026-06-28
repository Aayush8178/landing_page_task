import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-gradient-to-br from-slate-950 via-brand-deep to-cyan-600 px-8 py-14 text-white shadow-soft"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_28%)]" />
        <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Ready to position yourself as premium legal talent?</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Start delivering contract work that clients trust and pay more for.
            </h2>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
            <a href="#pricing" className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus-ring">
              Reserve your access
              <ArrowRight className="ml-3 h-4 w-4" />
            </a>
            <a href="#curriculum" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/15 focus-ring">
              Explore curriculum
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default FinalCTA;
