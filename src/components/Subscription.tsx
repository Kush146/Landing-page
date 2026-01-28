import Image from "next/image";

/**
 * Subscription Component
 * Contains two sub-sections:
 * 1. Benefits bar (Returns, Shipping, Support)
 * 2. Subscribe & Save promotional card
 */

interface BenefitProps {
  icon: string;
  title: string;
  description: string;
}

const BenefitItem = ({ icon, title, description }: BenefitProps) => (
  <div className="flex flex-col items-center">
    <div className="mb-6 text-primary">
      <span className="material-icons-outlined text-5xl">{icon}</span>
    </div>
    <h4 className="text-xl font-black mb-3 italic">{title}</h4>
    <p className="text-slate-500 dark:text-slate-400">{description}</p>
  </div>
);

const Subscription = () => {
  const benefits: BenefitProps[] = [
    {
      icon: "inventory_2",
      title: "Returns Policy",
      description: "We've never had a return. That's how confident we are.",
    },
    {
      icon: "local_shipping",
      title: "Fast Delivery",
      description:
        "Guaranteed next-day shipping across New Zealand and Australia.",
    },
    {
      icon: "support_agent",
      title: "Customer Support",
      description: "Contact us for personalised recommendations.",
    },
  ];

  const subscriptionBenefits = [
    "Save Upto 20%",
    "From as little as $0.70 a day",
    "Pause or cancel anytime",
  ];

  return (
    <>
      {/* Benefits Bar */}
      <section className="py-24 border-b border-slate-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {benefits.map((benefit) => (
              <BenefitItem key={benefit.title} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe & Save – no white card, content directly on section bg */}
      <section className="py-24 bg-red-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="p-0 lg:py-8">
                <h2 className="text-5xl font-display font-black mb-6 italic">
                  <span className="text-primary">Subscribe</span> &amp; Save
                </h2>
                <p className="text-lg text-slate-500 dark:text-slate-400 mb-10 leading-relaxed">
                  Join our subscription program and ensure your horses never miss
                  a day of peak performance nutrition.
                </p>
                <ul className="space-y-4 mb-12">
                  {subscriptionBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-3 text-lg font-bold"
                    >
                      <span className="material-icons-outlined text-primary">
                        check_circle
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <button className="bg-primary text-white px-10 py-4 rounded-full font-black text-lg hover:scale-105 hover:bg-primary/90 transition-all duration-200" type="submit">
                  Shop Now
                </button>
              </div>

              {/* Product Images – 9 as container (690×518, radius 36px), 91 inside; Figma layout */}
              <div
                className="relative mx-auto w-full max-w-[690px] overflow-hidden rounded-[36px]"
                style={{ aspectRatio: "690/518" }}
              >
                <Image
                  alt="Subscribe & Save"
                  className="object-cover"
                  src="/images/9.jpg"
                  fill
                  sizes="(max-width: 1024px) 100vw, 690px"
                />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="relative w-full max-w-[420px] aspect-[280/160]">
                    <Image
                      alt="Subscribe & Save"
                      className="object-contain drop-shadow-lg"
                      src="/images/91.png"
                      fill
                      sizes="420px"
                    />
                  </div>
                </div>
              </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Subscription;
