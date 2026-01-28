/**
 * Hero Main Heading – Figma exact
 * Lufga 700, 80px, 110% lh, 0% letter-spacing, white.
 * Width 1024px, height auto, margin-bottom 24px. Natural wrap into 2 lines; no <br> unless required by width.
 */
export default function HeroTitle() {
  return (
    <h1
      style={{
        fontFamily: "Lufga, var(--font-montserrat), Montserrat, sans-serif",
        fontWeight: 700,
        fontSize: "80px",
        lineHeight: "110%",
        letterSpacing: "0%",
        color: "rgba(255,255,255,1)",
        width: "1024px",
        marginBottom: "24px",
      }}
    >
      Win your horserace with TTL supplements
    </h1>
  );
}
