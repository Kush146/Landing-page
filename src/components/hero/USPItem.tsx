import { LucideIcon } from "lucide-react";

/**
 * USPItem – Hero USP pill (Figma).
 * Pink pill, thin red border, white circle behind icon.
 * twoLines: allow text to wrap to 2 lines (for longer labels).
 */
interface USPItemProps {
  icon: LucideIcon;
  text: string;
  twoLines?: boolean;
}

export default function USPItem({ icon: Icon, text, twoLines }: USPItemProps) {
  return (
    <div
      className="flex min-w-0 items-center overflow-hidden"
      style={{
        minHeight: "63px",
        height: twoLines ? "auto" : "63px",
        borderRadius: "72.22px",
        backgroundColor: "rgba(255,224,224,1)",
        border: "1px solid #E23F44",
        padding: "12px 16px",
        gap: "12px",
      }}
    >
      <div
        className="flex flex-shrink-0 items-center justify-center rounded-full bg-white"
        style={{ width: "40px", height: "40px" }}
      >
        <Icon
          width={32}
          height={32}
          style={{ color: "#E23F44" }}
        />
      </div>
      <span
        className={`min-w-0 ${twoLines ? "line-clamp-2" : "truncate"}`}
        style={{
          fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
          fontSize: "13px",
          fontWeight: 500,
          color: "#1f2937",
          lineHeight: 1.2,
        }}
      >
        {text}
      </span>
    </div>
  );
}
