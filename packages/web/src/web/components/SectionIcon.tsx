import type { LucideIcon } from "lucide-react";
import "./section-icon.css";

export function SectionIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="pc-feature-icon" aria-hidden="true">
      <Icon />
    </span>
  );
}
