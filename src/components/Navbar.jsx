import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { navLinks } from '../data/content';

const Navbar = ({ scrolled }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={false}
      animate={{ backgroundColor: scrolled ? 'rgba(248,250,252,0.96)' : 'transparent', backdropFilter: scrolled ? 'blur(18px)' : 'none' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#top" className="inline-flex items-center gap-3 text-slate-900">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-deep text-white shadow-soft">
            L
          </span>
          <div>
            <p className="text-sm font-semibold">Legal Launch</p>
            <p className="text-xs text-slate-500">Premium course</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="transition duration-300 hover:text-slate-900 hover:underline decoration-brand-soft decoration-2 underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:shadow-soft"
          >
            Enroll Now
            <ArrowRight size={16} />
          </a>
        </div>

        <button
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 transition hover:shadow-soft lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.25 }}
          className="border-t border-slate-200 bg-white/95 lg:hidden"
        >
          <div className="space-y-3 px-6 py-5">
            {navLinks.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="block rounded-2xl px-4 py-3 text-slate-900 transition hover:bg-slate-50" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="#pricing" className="block rounded-2xl bg-brand text-white px-4 py-3 text-center font-semibold transition hover:bg-brand-deep" onClick={() => setOpen(false)}>
              Enroll Now
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Navbar;
