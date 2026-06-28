import { motion } from 'framer-motion';

const SectionHeading = ({ eyebrow, title, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="max-w-2xl"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-deep mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
        {title}
      </h2>
      <p className="text-slate-600 leading-8">{description}</p>
    </motion.div>
  );
};

export default SectionHeading;
