import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaStyle?: "primary" | "ghost";
  highlighted?: boolean;
  badge?: string;
  onClick?: () => void;
  // FIX: removed unused `delay` prop from interface
}

export default function PricingCard({
  name,
  price,
  description,
  features,
  ctaText,
  ctaStyle = "ghost",
  highlighted = false,
  badge,
  onClick,
}: PricingCardProps) {
  return (
    <div
      className={`relative rounded-3xl p-8 md:p-10 transition-all duration-300 hover:-translate-y-2 ${
        highlighted
          ? "bg-card-dark border border-green-brand/30 animate-glow-pulse"
          : "bg-card-dark border border-mid-gray"
      }`}
    >
      {badge && (
        <div className="absolute -top-3 right-8 bg-green-brand text-dark text-[0.75rem] font-semibold uppercase px-4 py-1 rounded-full">
          {badge}
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-2xl font-medium text-light-text mb-1">{name}</h3>
        <p className={`text-4xl font-normal mt-3 ${highlighted ? "text-green-brand" : "text-light-text"}`}>
          {price}
        </p>
        <p className="text-muted-text text-sm mt-2">{description}</p>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-brand flex-shrink-0 mt-0.5" />
            <span className="text-body-text text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onClick}
        className={`w-full py-3.5 px-6 rounded-xl font-medium text-sm transition-all duration-200 ${
          ctaStyle === "primary"
            ? "bg-green-brand text-dark hover:bg-green-light hover:shadow-glow"
            : "border border-mid-gray text-light-text hover:border-muted-text"
        }`}
      >
        {ctaText}
      </button>
    </div>
  );
}
