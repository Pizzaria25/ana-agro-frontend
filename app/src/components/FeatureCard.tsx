import { useRef, useCallback } from "react";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  variant?: "gradient" | "gradient2" | "default";
  className?: string;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  variant = "default",
  className = "",
}: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 16}deg) rotateX(${-y * 16}deg) scale(1.02)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)";
  }, []);

  const bgClass =
    variant === "gradient"
      ? "brand-gradient"
      : variant === "gradient2"
      ? "brand-gradient-2"
      : "bg-card-dark/60 backdrop-blur-md";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${bgClass} border border-white/[0.08] rounded-2xl p-8 transition-all duration-300 hover:border-white/[0.15] cursor-default ${className}`}
      style={{
        transform: "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)",
        transition: "transform 0.3s ease-out, border-color 0.3s ease-out, box-shadow 0.3s ease-out",
        willChange: "transform",
      }}
    >
      <div className="w-12 h-12 rounded-xl bg-green-brand/10 flex items-center justify-center mb-5">
        <Icon className="w-6 h-6 text-green-brand" />
      </div>
      <h3 className="text-lg font-medium text-light-text mb-2">{title}</h3>
      <p className="text-sm leading-relaxed text-body-text/80">{description}</p>
    </div>
  );
}
