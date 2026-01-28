import Image from "next/image";
import NewsletterForm from "./NewsletterForm";

/**
 * GallerySignup Component
 * Two-column layout with image gallery and newsletter signup form
 * Includes social media links
 */
const GallerySignup = () => {
  const galleryImages = [
    { src: "/images/11.jpg", alt: "Stay ahead 1" },
    { src: "/images/133.jpg", alt: "Stay ahead 2" },
    { src: "/images/134.jpg", alt: "Stay ahead 3" },
    { src: "/images/135.jpg", alt: "Stay ahead 4" },
    { src: "/images/136.jpg", alt: "Stay ahead 5" },
    { src: "/images/137.jpg", alt: "Stay ahead 6" },
  ];

  const socialLinks = [
    { icon: "facebook", href: "#", label: "Facebook" },
    { icon: "photo_camera", href: "#", label: "Instagram" },
    { icon: "play_circle", href: "#", label: "YouTube" },
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Image Gallery – square tiles, tight gaps (bottom row pushed up) */}
        <div className="grid grid-cols-3 gap-x-2 gap-y-1 sm:gap-x-3 sm:gap-y-2 items-start">
          {galleryImages.map((image) => (
            <div
              key={image.alt}
              className="group relative w-full aspect-square overflow-hidden rounded-xl transition-transform duration-300 hover:scale-[1.02]"
            >
              <Image
                alt={image.alt}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                src={image.src}
                fill
                sizes="(max-width: 1024px) 33vw, 20vw"
              />
            </div>
          ))}
        </div>

        {/* Signup Form */}
        <div>
          <h2 className="text-4xl font-display font-black text-primary mb-6">
            Stay Ahead of the Pack
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
            Sign up for exclusive offers, training tips from the pros, and new
            product announcements.
          </p>
          <NewsletterForm />

          {/* Social Links */}
          <div className="flex gap-6 mt-10">
            {socialLinks.map((link) => (
              <a
                key={link.icon}
                href={link.href}
                aria-label={link.label}
                className="text-slate-400 hover:text-primary transition-colors duration-200"
              >
                <span className="material-icons-outlined">{link.icon}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySignup;
