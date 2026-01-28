import Image from "next/image";

/**
 * SectionSplitImageText Component
 * Two alternating sections with image and text content
 * First: "Uniquely formulated for horse trainers"
 * Second: "Natural Bleeder Remedy"
 */
const SectionSplitImageText = () => {
  return (
    <>
      {/* Section 1: Who Want to Win — scroll target for Hero CTA */}
      <section id="uniquely-formulated-for-horse-trainers" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h3 className="text-2xl font-display font-bold mb-2">
              Uniquely formulated <br />
              for horse trainers
            </h3>
            <h2 className="text-4xl font-display font-black text-primary mb-6">
              Who Want to Win
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              From joint health to muscle strength, our products keep your horse
              race-ready, fast, and ready to win. With advanced formulations
              trusted by top trainers, you can push past the competition and
              achieve the results you&apos;ve been aiming for.
            </p>
            <a
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold hover:gap-4 hover:bg-primary/90 transition-all duration-300 group"
              href="#"
            >
              Get Race Ready
              <span className="material-icons-outlined transition-transform duration-300 group-hover:translate-x-0.5">arrow_right_alt</span>
            </a>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <Image
                alt="Uniquely formulated for horse trainers"
                className="w-full aspect-[4/3] object-cover"
                src="/images/1st intro.png"
                width={600}
                height={450}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Bleeder Remedy */}
      <section className="py-24 bg-surface-light dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl -rotate-3 hover:rotate-0 transition-transform duration-500">
              <Image
                alt="Natural Bleeder Remedy"
                className="w-full aspect-[4/3] object-cover"
                src="/images/second intro.jpg"
                width={600}
                height={450}
              />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold mb-2">Natural</h3>
              <h2 className="text-4xl font-display font-black text-primary mb-6">
                Bleeder Remedy
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                While more than 95% of racehorses experience exercise-induced
                pulmonary haemorrhage (EIPH), commonly known as bleeders, you
                want to avoid exposing them to side effects like dehydration
                from potent drugs. TTL&apos;s BleederShield can help strengthen
                capillaries in the lungs, reduce oxidative stress, and improve
                blood flow.
              </p>
              <a
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold hover:gap-4 hover:bg-primary/90 transition-all duration-300 group"
                href="#"
              >
                Get Race Ready
                <span className="material-icons-outlined transition-transform duration-300 group-hover:translate-x-0.5">arrow_right_alt</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SectionSplitImageText;
