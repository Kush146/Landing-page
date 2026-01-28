/**
 * Hero Subheading – Figma exact
 * Montserrat 400, 26px, 150% lh, 0% letter-spacing, white.
 * Width 648px, margin-bottom 32px. Left-aligned with headline and eyebrow.
 */
export default function HeroSubtitle() {
  return (
    <p
      style={{
        fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
        fontWeight: 400,
        fontSize: "26px",
        lineHeight: "150%",
        letterSpacing: "0%",
        color: "rgba(255,255,255,1)",
        width: "648px",
        marginBottom: "32px",
      }}
    >
      Scientifically formulated racehorse supplements from the home of champions
    </p>
  );
}
