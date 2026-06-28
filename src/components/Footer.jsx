const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 py-14 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Legal Launch</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
            Premium contract drafting training for legal freelancers who want to build trusted client relationships.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <a href="#why" className="text-sm transition hover:text-white">Why it works</a>
          <a href="#pricing" className="text-sm transition hover:text-white">Pricing</a>
          <a href="#reviews" className="text-sm transition hover:text-white">Testimonials</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
