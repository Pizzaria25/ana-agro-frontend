import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ParticleCanvas from "@/components/ParticleCanvas";
import WhatsAppConversation from "@/components/WhatsAppConversation";

const heroMessages = [
  {
    id: 1,
    sender: "ana" as const,
    text: "Oi 😄 A Ana aqui. O que aconteceu aí na lavoura? 🌱",
    time: "14:30",
  },
  {
    id: 2,
    sender: "producer" as const,
    text: "Apareceu ferrugem na minha soja depois da chuva",
    time: "14:31",
  },
  {
    id: 3,
    sender: "ana" as const,
    text: "Depois dessa chuva isso aumentou bastante mesmo. Você conseguiu aplicar preventivo?",
    time: "14:32",
  },
];

export default function HeroSection() {
  const openAnaChat = () => {
    window.location.href = "/chat";
  };

  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!textRef.current || !mockupRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(textRef.current.querySelectorAll(".hero-label"), {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.3,
      })
        .from(
          textRef.current.querySelectorAll(".hero-headline"),
          { y: 20, opacity: 0, duration: 0.6 },
          "-=0.3"
        )
        .from(
          textRef.current.querySelectorAll(".hero-subtext"),
          { y: 20, opacity: 0, duration: 0.6 },
          "-=0.3"
        )
        .from(
          textRef.current.querySelectorAll(".hero-cta"),
          { y: 20, opacity: 0, duration: 0.6 },
          "-=0.3"
        )
        .from(
          mockupRef.current,
          { y: 30, opacity: 0, scale: 0.95, duration: 0.8 },
          "-=0.4"
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full items-center overflow-hidden bg-dark"
      style={{ minHeight: "700px" }}
    >
      <ParticleCanvas />

      <div
        className="pointer-events-none absolute inset-0 z-[1] animate-orb-pulse"
        style={{
          background:
            "radial-gradient(ellipse 60vw 40vh at 50% 40%, rgba(44, 201, 122, 0.12) 0%, transparent 70%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(44, 201, 122, 0.06) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[85rem] px-6 pb-20 pt-32 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[55%_45%] lg:gap-12">
          <div ref={textRef} className="flex flex-col justify-center">
            <span className="hero-label mb-6 text-[0.75rem] font-medium uppercase tracking-[0.1em] text-green-brand">
              ANA AGRO
            </span>

            <h1 className="hero-headline mb-6 font-display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.1] tracking-[-0.02em] text-light-text">
              Uma agrônoma no seu WhatsApp sempre que precisar 🌱
            </h1>

            <p className="hero-subtext mb-8 max-w-[34rem] text-[1.125rem] leading-[1.6] text-body-text">
              Converse com a Ana gratuitamente pelo site. No plano Pro, a
              conversa continua direto no WhatsApp com memória, continuidade e
              acompanhamento real da lavoura.
            </p>

            <div className="hero-cta flex flex-wrap gap-4">
              <button
                type="button"
                onClick={openAnaChat}
                className="group inline-flex items-center gap-2 rounded-xl bg-green-brand px-8 py-4 font-medium text-dark transition-all duration-200 hover:scale-[1.02] hover:bg-green-light hover:shadow-glow"
              >
                Experimentar grátis
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="https://wa.me/5518996308001?text=Ol%C3%A1%2C%20quero%20conhecer%20a%20Ana%20Agro%20%F0%9F%8C%B1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-green-brand px-8 py-4 font-medium text-green-brand transition-all duration-200 hover:bg-green-brand/10"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <div
            ref={mockupRef}
            className="flex justify-center lg:justify-end"
            style={{ transform: "rotate(2deg)" }}
          >
            <div className="w-full max-w-[360px] animate-float">
              <WhatsAppConversation messages={heroMessages} compact autoPlay />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}