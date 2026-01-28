import Image from "next/image";

/**
 * Testimonials Component
 * Displays trainer testimonials in a 3-column grid
 * Each card includes image, quote, and trainer info
 */

interface Testimonial {
  image: string;
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => (
  <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-zinc-800 flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:border-slate-200 dark:hover:border-zinc-700">
    <Image
      alt="Trainer Review"
      className="w-full h-48 object-cover flex-shrink-0"
      src={testimonial.image}
      width={400}
      height={192}
    />
    <div className="p-8 flex flex-col flex-1 min-h-0">
      <p className="text-slate-600 dark:text-slate-400 italic mb-8 flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-4 mt-auto flex-shrink-0">
        <Image
          alt={testimonial.name}
          className="w-12 h-12 rounded-full bg-slate-100 object-cover"
          src={testimonial.avatar}
          width={48}
          height={48}
        />
        <div>
          <p className="font-bold">{testimonial.name}</p>
          <p className="text-xs text-slate-400">{testimonial.title}</p>
        </div>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const testimonials: Testimonial[] = [
    {
      image: "/images/5.jpg",
      quote:
        "At The Trainer Locker, I focus on building trust and communication between horse and rider, With over 15 years of experience.",
      name: "James Morgan",
      title: "Certificate IV in Horse Racing",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBvIhWRUGm3f7caY-AjZp6wQazNlWMD-SqEY2Zg_-s_fRYfCCX5HojXDsVEfOXcr6GMqAVbM5sqnMBUIAr_V1dnlTFWRn1xw9LatWMTOCEQlQHzsiAOW89DT3VcIiOISxRrDebkEdm6ZWZ22j9cELa7wP-yrrPcEA2sa7toXQyioMU7fPGA8h-P5gIUZqkZq4udjS_e5_kdAk8SEDXi20YjL9weNv0z-i7HagB_7j1OMlp8rPcn8jzdM4wPOEVamiGrN058Ro0WIlM",
    },
    {
      image: "/images/6.jpg",
      quote:
        "The results in recovery times after using the supplements have been phenomenal. My horses are back and ready to train much faster.",
      name: "Sarah Jenkins",
      title: "Professional Equine Trainer",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDXQhcRyxJ1gYq3tOx1o84csXwusGsO3nWsFukUnlz2M24Eg_7Xq15D7i2s3eF0KKyvjHYfprzVPdsSGtfBN1qr77e87khExvLKCzxnno1u2HB2Y1HNg1mNkPmVqtiYBOAl7kxZza8bo6LO-SZ2D0kmuwTufRpyxntB0HRN8nRIxtKCCn-Fz_NRAPCrstpimM6kU6oqkimRV8U17DkdN_-Z6hLgXVQ9IGfiQumFrGcSfouvzmI9L-jyz-7yp5XFCRPKtQWaO_tk57k",
    },
    {
      image: "/images/7.jpg",
      quote:
        "Pure ingredients and results you can see. It's transformed our stable's approach to performance nutrition.",
      name: "Michael Chen",
      title: "G1 Winning Trainer",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCg4RTJLE_AArqb118IM2ni-JFyNCjw1P4YrTWEp5KKq3LYxn7RJdmSwpQKwUO4UXlepIql0STK3wlqU7D5mx8OgvCAIi3ZGbcbwJ5FXw-tNy_Qg4yiD2t2bwyc_zfxl7Sa5ZA8cdvJ7tJSX8Rtv-LiPUtKKJ1NEPbw_4ix_XcYhzPA3MGvKBMUH2X6x2SRQPrN6-CGUkY4QzvJ41Z0V5utf9RNR5EZ-VC1n0C4vYPek9aMz6qSPNcmz_v-GmpEmXzo_-Vmmg6c0E8",
    },
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <h2 className="text-4xl font-display font-black mb-4">
          Trusted by <span className="text-primary italic">trainers</span>
          <br />
          across New Zealand and Australia
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          Outperform the competition. Your horse&apos;s energy, stamina, and
          recovery can be the 1% difference between first and second place.
        </p>
      </div>

      {/* Testimonials Grid – items stretch so profile blocks align at bottom */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} testimonial={testimonial} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
