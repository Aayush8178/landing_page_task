import { useState } from 'react';
import { motion } from 'framer-motion';
import { faqItems } from '../data/content';
import { ChevronDown } from 'lucide-react';

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">FAQ</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Questions answered for legal professionals considering the program.
        </h2>
        <div className="mt-10 space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.article
                key={item.question}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-slate-950">{item.question}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-500 transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && <div className="border-t border-slate-200 px-6 py-5 text-slate-600 leading-7">{item.answer}</div>}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
