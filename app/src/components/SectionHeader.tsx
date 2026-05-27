import ScrollReveal from "./ScrollReveal";

interface SectionHeaderProps {
  label: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  highlightWord?: string;
}

export default function SectionHeader({
  label,
  heading,
  subheading,
  align = "center",
  highlightWord,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  const renderHeading = () => {
    if (!highlightWord) return heading;
    const parts = heading.split(highlightWord);
    if (parts.length === 1) return heading;
    return (
      <>
        {parts[0]}
        <span className="text-green-brand">{highlightWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className={`flex flex-col ${alignClass} mb-12 md:mb-16`}>
      <ScrollReveal delay={0} y={20}>
        <span className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-muted-text mb-4 block">
          {label}
        </span>
      </ScrollReveal>
      <ScrollReveal delay={0.1} y={20}>
        <h2 className="text-[clamp(1.75rem,3.5vw,3.5rem)] font-normal leading-[1.15] tracking-[-0.02em] text-light-text">
          {renderHeading()}
        </h2>
      </ScrollReveal>
      {subheading && (
        <ScrollReveal delay={0.2} y={20}>
          <p className="mt-4 text-[1.125rem] leading-[1.6] text-body-text max-w-[36rem]">
            {subheading}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
