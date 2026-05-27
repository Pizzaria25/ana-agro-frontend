import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import ScrollReveal from "@/components/ScrollReveal";

const carouselImages = [
  { src: "/assets/carousel-1.jpg", alt: "Soybean fields aerial view" },
  { src: "/assets/carousel-2.jpg", alt: "Farmer hands with soil and sprout" },
  { src: "/assets/carousel-3.jpg", alt: "Agricultural technology tablet" },
  { src: "/assets/carousel-4.jpg", alt: "Corn field dramatic sky" },
  { src: "/assets/carousel-5.jpg", alt: "Tractor GPS guidance sunset" },
  { src: "/assets/carousel-6.jpg", alt: "Soybean leaves morning dew" },
  { src: "/assets/carousel-7.jpg", alt: "Producer with smartphone in field" },
  { src: "/assets/carousel-8.jpg", alt: "Irrigation system rainbow" },
  { src: "/assets/carousel-9.jpg", alt: "Harvest wheat field combine" },
  { src: "/assets/carousel-10.jpg", alt: "Farmers conversation in field" },
];

export default function CarouselSection() {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative w-full py-20 md:py-32 bg-dark overflow-hidden">
      {/* Centered glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(44, 201, 122, 0.06) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-[85rem] mx-auto px-6 md:px-8 lg:px-12">
        <SectionHeader
          label="AGRICULTURA E TECNOLOGIA"
          heading="O campo e a inovação, juntos"
          align="center"
        />

        <ScrollReveal delay={0.2} scale={0.9}>
          <div
            className="relative h-[400px] md:h-[500px] flex items-center justify-center"
            style={{ perspective: "1200px" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              setHoveredIndex(null);
            }}
          >
            <div
              className="relative w-full h-full"
              style={{
                transformStyle: "preserve-3d",
                // FIX: use the Tailwind animation class instead of duplicating the keyframe inline
                animation: `carousel-spin 40s linear infinite`,
                animationPlayState: isPaused ? "paused" : "running",
              }}
            >
              {carouselImages.map((image, index) => {
                const angle = (360 / carouselImages.length) * index;
                const isHovered = hoveredIndex === index;
                const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index;

                return (
                  <div
                    key={index}
                    className="absolute left-1/2 top-1/2 transition-all duration-300 cursor-pointer"
                    style={{
                      width: "280px",
                      height: "200px",
                      marginLeft: "-140px",
                      marginTop: "-100px",
                      transform: `rotateY(${angle}deg) translateZ(400px) scale(${isHovered ? 1.1 : 1})`,
                      backfaceVisibility: "hidden",
                      opacity: isOtherHovered ? 0.5 : 1,
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div
                      className="w-full h-full rounded-2xl overflow-hidden transition-all duration-300"
                      style={{
                        border: isHovered
                          ? "2px solid rgba(44, 201, 122, 0.5)"
                          : "2px solid rgba(255, 255, 255, 0.05)",
                        boxShadow: isHovered
                          ? "0 10px 40px rgba(44, 201, 122, 0.2), 0 10px 40px rgba(0, 0, 0, 0.5)"
                          : "0 10px 40px rgba(0, 0, 0, 0.5)",
                      }}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
      {/* FIX: removed duplicate inline <style> keyframe — carousel-spin is already defined in tailwind.config.js */}
    </section>
  );
}
