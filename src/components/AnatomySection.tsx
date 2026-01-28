import Image from "next/image";

/**
 * AnatomySection Component
 * Support Your Horse section with UN-LOCK+ product card and poster image.
 * Poster size aligned to match the UN-LOCK+ card height.
 */
const AnatomySection = () => {
  return (
    <section className="py-24 bg-white dark:bg-surface-dark text-slate-900 dark:text-slate-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header – left-aligned like other sections */}
        <div className="text-left mb-16">
          <h2 className="text-4xl font-display font-black mb-4">
            Support <span className="text-primary italic">Your Horse</span>, Head
            to Hoof
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
            Click to learn how our products enhance specific areas for race-day
            readiness.
          </p>
        </div>

        {/* Content Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Product Card – same UN-LOCK+ card & image as Core Products */}
            <div className="lg:col-span-4 flex">
              <div className="bg-white dark:bg-zinc-900 text-slate-900 dark:text-slate-100 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-zinc-800 w-full flex flex-col">
                <div className="relative h-48 w-full mb-6 rounded-xl overflow-hidden bg-slate-50 dark:bg-zinc-800/50 flex items-center justify-center">
                  <Image
                    alt="UN-LOCK+"
                    className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
                    src="/images/1st.png"
                    width={300}
                    height={192}
                  />
                </div>
                <h4 className="text-xl font-black mb-2 uppercase italic text-slate-900 dark:text-slate-100">
                  UN-LOCK+
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                  Horse performance muscle formula for endurance and speed.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-slate-900 dark:text-slate-100">$149.00</span>
                  <button className="bg-primary text-white px-6 py-2 rounded-full text-xs font-bold hover:bg-primary/90 hover:scale-[1.02] transition-all duration-200" type="button">
                    Shop Now
                  </button>
                </div>
              </div>
            </div>

            {/* Poster – same height as UN-LOCK+ card, rounded like card */}
            <div className="lg:col-span-8 relative min-h-[280px] h-full rounded-3xl overflow-hidden shadow-xl border border-slate-100 dark:border-zinc-800">
              <Image
                alt="Support your horse"
                src="/images/poster.jpg"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2"></div>
    </section>
  );
};

export default AnatomySection;
