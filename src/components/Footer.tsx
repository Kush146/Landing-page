import Image from "next/image";

/**
 * Footer Component
 * Black bg, drug-free badge (100.png), Trust in Every Scoop | Quick Links | Contact us,
 * copyright + legal row. Matches reference styling.
 */
const Footer = () => {
  const quickLinks = [
    { label: "Shop", href: "#" },
    { label: "About", href: "#" },
    { label: "Bundles", href: "#" },
    { label: "Contact", href: "#" },
  ];

  const contactInfo = [
    { icon: "mail", text: "contact@company.com" },
    { icon: "call", text: "(414) 687 - 5892" },
    { icon: "location_on", text: "794 Mcallister St San Francisco, 94102" },
  ];

  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-y-12 lg:gap-x-16 lg:gap-y-0 mb-16 items-start">
          {/* Left: Drug-free badge + Trust in Every Scoop – top-aligned with Quick Links / Contact us */}
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <Image
              alt="Drug Free"
              src="/images/100.png"
              width={268}
              height={232}
              className="flex-shrink-0 object-contain object-top"
              style={{ width: 268, height: 232 }}
            />
            <div className="flex flex-col gap-2.5 sm:text-left text-center">
              <h3
                className="mb-0"
                style={{
                  fontFamily: "Lufga, var(--font-montserrat), sans-serif",
                  fontWeight: 600,
                  fontSize: "18px",
                  lineHeight: "120%",
                  letterSpacing: "0%",
                  maxWidth: "245px",
                }}
              >
                <span className="text-primary">Trust</span>{" "}
                <span className="text-white">in</span>{" "}
                <span className="text-primary">Every Scoop</span>
              </h3>
              <p className="text-[12px] text-white opacity-90 leading-snug">
                Non-swabbale formulas for your peace of mind
              </p>
            </div>
          </div>

          {/* Right: Quick Links + Contact us – gap between them */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-10 lg:gap-14 items-start">
            <div>
              <h5 className="font-bold text-white mb-5 text-base">
                Quick Links
              </h5>
              <ul className="space-y-3 text-white">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      className="hover:text-primary transition-colors no-underline"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:pl-4 lg:pl-8">
              <h5 className="font-bold text-white mb-5 text-base">
                Contacts us
              </h5>
              <ul className="space-y-4 text-white">
                {contactInfo.map((item) => (
                  <li key={item.icon} className="flex items-center gap-3">
                    <span className="material-icons-outlined text-white text-lg flex-shrink-0">
                      {item.icon}
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom row: Copyright | All Rights Reserved | Terms | Privacy */}
        <div className="pt-8 border-t border-zinc-600 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white">
          <p>Copyright © 2024 The Trainer Locker</p>
          <p className="text-center md:text-right">
            All Rights Reserved |{" "}
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Terms and Conditions
            </a>{" "}
            |{" "}
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
