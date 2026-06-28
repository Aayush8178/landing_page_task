import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { heroHighlights } from '../data/content';

const float = {
  animate: {
    y: [0, -12, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-28 sm:pb-28 lg:pt-32">
      <div className="absolute inset-x-0 top-0 h-80 bg-hero-radial opacity-90" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div className="relative z-10">
          {/* removed decorative badge per request - keeps hero cleaner */}

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl"
          >
            Master contract drafting and launch your legal freelancing practice with confidence.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}
            className="mt-6 max-w-xl text-lg leading-8 text-slate-600"
          >
            A refined, practice-first course for lawyers who want to offer premium contract services, win better clients, and build a sustainable freelance career.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a href="#pricing" className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-4 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-deep focus-ring">
              Enroll Now
              <ArrowRight className="ml-3 h-4 w-4" />
            </a>
            <a href="#curriculum" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:shadow-soft focus-ring">
              View curriculum
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: 'easeOut' }}
            className="mt-12 grid gap-3 sm:grid-cols-2"
          >
            {heroHighlights.map((item) => (
              <div key={item} className="rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-soft">
                <p className="text-sm font-semibold text-slate-900">{item}</p>
              </div>
            ))}
          </motion.div>

          <div className="mt-12 flex flex-col gap-4 rounded-3xl bg-slate-950/95 px-6 py-6 text-white shadow-soft sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Trusted by</p>
              <p className="mt-2 text-xl font-semibold">Top freelancing professionals & teams.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <span className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-slate-200">Career-ready strategies</span>
              <span className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-slate-200">Legal systems for freelancers</span>
              <span className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-slate-200">Client-ready frameworks</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex justify-center">
          <div className="relative isolate w-[540px] max-w-full rounded-[2.5rem] border border-white/80 bg-white/90 p-6 shadow-soft sm:p-10">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-brand/20 via-transparent to-cyan-100 opacity-80 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-xl">
              <div className="absolute -left-16 top-8 h-44 w-44 rounded-full bg-brand/40 blur-3xl" />
              <div className="absolute right-6 top-6 h-20 w-20 rounded-full bg-cyan-400/15 blur-3xl" />
              <div className="relative space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-300">Live review</p>
                    <h3 className="mt-3 text-2xl font-semibold">Contract intelligence lab</h3>
                  </div>
                  <ShieldCheck className="h-10 w-10 rounded-3xl bg-white/10 p-2 text-cyan-200" />
                </div>
                <p className="text-sm leading-7 text-slate-300">
                  Practical sessions with clause review, negotiation signals and premium drafting guidance.
                </p>

                <div className="grid gap-4 rounded-3xl bg-slate-900/95 p-4">
                  <div className="flex items-center justify-between rounded-3xl bg-slate-850/90 px-4 py-3">
                    <span className="text-sm text-slate-200">Live review labs</span>
                    <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">54 sessions</span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {['Proposal refinement', 'Clause checklists', 'Scope control', 'Career system'].map((badge) => (
                      <div key={badge} className="rounded-3xl bg-white/5 px-4 py-3 text-sm text-slate-300">
                        {badge}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <motion.div
              variants={float}
              animate="animate"
              className="pointer-events-none absolute -bottom-8 left-1/2 w-[220px] -translate-x-1/2 rounded-[2rem] bg-white/95 p-5 shadow-soft"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Freelance pulse</p>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Progress signal</p>
                </div>
                <div className="rounded-3xl bg-brand px-3 py-2 text-sm font-semibold text-white">Live</div>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-4/5 rounded-full bg-brand" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
