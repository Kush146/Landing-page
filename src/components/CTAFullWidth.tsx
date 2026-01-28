import Image from "next/image";

/**
 * CTAFullWidth Component
 * Full-width call-to-action section with background image
 * Highlights drug-free formulas and encourages user action
 */
const CTAFullWidth = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image – 8 */}
      <div className="absolute inset-0">
        <Image
          alt="Race-ready performance"
          className="w-full h-full object-cover"
          src="/images/8.jpg"
          fill
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <h2 className="text-4xl md:text-5xl font-display font-black mb-6 max-w-3xl leading-tight">
          Race-ready performance starts now
        </h2>
        <p className="text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed">
          TTL racehorse supplements are uniquely formulated in the United States
          — the most competitive horse racing arena in the world – to give your
          horses the stamina and health they need to push the limits for the win.
        </p>
        <h3 className="text-2xl font-bold text-white mb-12">
          Plus, they&apos;re 100% drug-free, so you can confidently train
        </h3>
        <a
          className="inline-flex items-center gap-2 bg-primary text-white px-10 py-5 rounded-full font-black text-lg hover:scale-105 hover:bg-primary/90 transition-all duration-200 shadow-2xl shadow-primary/30"
          href="#"
        >
          Get Started Today!
          <span className="material-icons-outlined">arrow_right_alt</span>
        </a>
      </div>
    </section>
  );
};

export default CTAFullWidth;
