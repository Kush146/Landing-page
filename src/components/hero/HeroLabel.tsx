/**
 * Hero Label – Figma exact
 * Montserrat 500, 16px, 100% lh, 10% letter-spacing, uppercase, white.
 * Width 540px, Height 20px, Margin-bottom 16px. No extra padding.
 */
export default function HeroLabel() {
  return (
    <span
      className="uppercase"
      style={{
        fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
        fontWeight: 500,
        fontSize: "16px",
        lineHeight: "100%",
        letterSpacing: "0.1em",
        color: "rgba(255,255,255,1)",
        width: "540px",
        height: "20px",
        display: "block",
        marginBottom: "16px",
      }}
    >
      MICROSECONDS MATTER
    </span>
  );
}
