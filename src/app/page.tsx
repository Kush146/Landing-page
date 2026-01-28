import {
  TopNoticeBar,
  Navbar,
  Hero,
  HeroUSPRow,
  SectionSplitImageText,
  ProductsGrid,
  AnatomySection,
  Testimonials,
  CTAFullWidth,
  Subscription,
  GallerySignup,
  Footer,
  ThemeToggle,
  ScrollToTop,
} from "@/components";

/**
 * Home Page
 * Main landing page for The Trainers Locker
 * Assembles all components in the correct visual order
 */
export default function Home() {
  return (
    <>
      {/* Top promotional banner */}
      <TopNoticeBar />

      {/* Navigation */}
      <Navbar />

      <main id="main">
      {/* Hero section with background image */}
      <Hero />

      {/* USP pills: centered, straddling hero + next section (half up, half down) */}
      <HeroUSPRow />

      {/* Two-column image/text sections */}
      <SectionSplitImageText />

      {/* Products grid */}
      <ProductsGrid />

      {/* Horse anatomy interactive section */}
      <AnatomySection />

      {/* Trainer testimonials */}
      <Testimonials />

      {/* Full-width CTA section */}
      <CTAFullWidth />

      {/* Benefits bar and subscription section */}
      <Subscription />

      {/* Image gallery and newsletter signup */}
      <GallerySignup />

      {/* Footer */}
      <Footer />
      </main>

      {/* Dark mode toggle button */}
      <ThemeToggle />

      {/* Scroll to top (visible after scroll) */}
      <ScrollToTop />
    </>
  );
}
