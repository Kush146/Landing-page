import { PackageCheck, Truck, Headphones, BadgeCheck } from "lucide-react";
import USPItem from "./USPItem";

/**
 * HeroUSPRow – 4 USP pills centered on page, straddling hero + next section.
 * Half on hero, half on section below. No alignment with hero content.
 */
export default function HeroUSPRow() {
  const items = [
    { icon: PackageCheck, text: "Never Got Returned Products", twoLines: true },
    { icon: Truck, text: "Fast Delivery Across NZ", twoLines: true },
    { icon: Headphones, text: "Customer Support" },
    { icon: BadgeCheck, text: "Certified Formulas" },
  ];

  return (
    <div
      className="relative z-10 flex w-full justify-center px-4 sm:px-6 lg:px-10"
      style={{ marginTop: "-32px" }}
    >
      <div className="grid w-full max-w-4xl grid-cols-4 gap-4">
        {items.map(({ icon, text, twoLines }) => (
          <USPItem key={text} icon={icon} text={text} twoLines={twoLines} />
        ))}
      </div>
    </div>
  );
}
