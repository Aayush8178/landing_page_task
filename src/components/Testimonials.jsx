import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import { testimonials } from '../data/content';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:pb-28">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="order-2 lg:order-1">
          <p className="text-sm uppercase tracking-[0.35em] text-brand-deep">Students' stories</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Graduates describe tangible freelance momentum, better proposals and stronger contract work.
          </h2>
          <p className="mt-5 max-w-xl text-slate-600 leading-7">
            These testimonials reflect the premium outcome: legal professionals who stopped trading hours and started selling systems.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          className="order-1 lg:order-2 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:p-8"
        >
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            loop
            className="!p-2"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.name}>
                <div className="space-y-6">
                  <div className="rounded-3xl bg-slate-50 p-6">
                    <p className="text-lg leading-8 text-slate-700">“{item.quote}”</p>
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-950">{item.name}</p>
                    <p className="mt-2 text-sm text-slate-500">{item.role}</p>
                    <p className="mt-4 text-sm font-semibold text-brand-deep">{item.highlight}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
