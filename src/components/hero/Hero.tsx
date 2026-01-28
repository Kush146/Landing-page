import Image from "next/image";
import HeroLabel from "./HeroLabel";
import HeroTitle from "./HeroTitle";
import HeroSubtitle from "./HeroSubtitle";

/**
 * Hero – Figma pixel-accurate.
 * Container: max-w 1024px, left-aligned, relative. Vertical spacing via padding only.
 */
export default function Hero() {
  return (
    <header className="relative flex h-[90vh] items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          alt="Thoroughbred horse racing"
          className="h-full w-full object-cover"
          src="/images/hero-bg.png"
          fill
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Content – same container + pl-[80px] as Navbar so left edge aligns with logo */}
      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col pl-4 pr-4 pt-20 text-left sm:pl-6 sm:pr-6 lg:px-10">
        <div className="relative w-full max-w-[1024px] pl-[80px]">
          <HeroLabel />
          <HeroTitle />
          <HeroSubtitle />
          {/* Discover CTA – Figma exact */}
          <a
            href="#uniquely-formulated-for-horse-trainers"
            className="inline-flex h-[46px] items-center rounded-full font-bold text-[#FFFFFF] transition-all duration-200 hover:bg-[rgba(195,50,55,1)] hover:scale-[1.02] active:scale-[0.98]"
            style={{
              paddingTop: "11px",
              paddingBottom: "11px",
              paddingLeft: "18px",
              paddingRight: "18px",
              backgroundColor: "rgba(223,63,68,1)",
              gap: "8px",
            }}
          >
            Discover
            <span className="material-icons-outlined" style={{ fontSize: "18px" }}>
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
