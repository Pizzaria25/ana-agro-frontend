import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollReveal from "@/components/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const memoryExamples = [
  "Você mencionou ferrugem na soja em março → Ana lembra no próximo ciclo",
  "Você usa adubo X → Ana sugere ajustes baseados no resultado",
  "Você plantou 50 hectares de milho → Ana acompanha o calendário ideal",
];

const timelineNodes = [
  { time: "Dia 1", text: "Produtor pergunta sobre ferrugem na soja", side: "right" as const },
  { time: "Dia 7", text: "Ana pergunta se a aplicação deu resultado", side: "left" as const },
  { time: "Dia 30", text: "Ana avisa sobre prevenção antes da próxima chuva", side: "right" as const },
];

export default function SmartMemorySection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!timelineRef.current || !lineRef.current) return;

    // Animate the vertical line growing
    gsap.from(lineRef.current, {
      scaleY: 0,
      transformOrigin: "top center",
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: timelineRef.current,
        start: "top 80%",
        once: true,
      },
    });

    // Animate timeline nodes
    const nodes = timelineRef.current.querySelectorAll(".timeline-node");
    gsap.from(nodes, {
      scale: 0.8,
      opacity: 0,
      duration: 0.5,
      stagger: 0.2,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: timelineRef.current,
        start: "top 80%",
        once: true,
      },
    });
  }, { scope: timelineRef });

  return (
    <section id="memory" className="relative w-full py-20 md:py-32 bg-near-black">
      {/* Green glow on left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(44, 201, 122, 0.08) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-[85rem] mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <ScrollReveal x={-20}>
              <span className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-muted-text mb-4 block">
                MEMÓRIA INTELIGENTE
              </span>
            </ScrollReveal>
            <ScrollReveal x={-20} delay={0.1}>
              <h2 className="text-[clamp(1.75rem,3.5vw,3.5rem)] font-normal leading-[1.15] tracking-[-0.02em] text-light-text mb-6">
                A Ana <span className="text-green-brand">lembra</span> das suas conversas.
              </h2>
            </ScrollReveal>
            <ScrollReveal x={-20} delay={0.2}>
              <p className="text-[1.125rem] leading-[1.6] text-body-text max-w-[28rem] mb-8">
                Quanto mais você conversa, mais a Ana entende sua lavoura, suas dúvidas 
                e seu jeito de trabalhar. Ela não esquece nada — e isso faz toda a diferença.
              </p>
            </ScrollReveal>

            {/* Memory examples */}
            <div className="space-y-3">
              {memoryExamples.map((example, index) => (
                <ScrollReveal key={index} x={-20} delay={0.3 + index * 0.1}>
                  <div className="bg-card-dark/50 border-l-[3px] border-green-brand rounded-r-lg px-4 py-3">
                    <p className="text-sm text-body-text">{example}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div ref={timelineRef} className="relative">
            <div className="relative flex flex-col items-center gap-8">
              {/* Vertical line */}
              <div
                ref={lineRef}
                className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
                style={{
                  background:
                    "linear-gradient(to bottom, #2cc97a, rgba(44, 201, 122, 0.2))",
                }}
              />

              {timelineNodes.map((node, index) => (
                <div
                  key={index}
                  className={`timeline-node relative flex items-center gap-6 w-full ${
                    node.side === "left" ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  {/* Card */}
                  <div
                    className={`flex-1 ${
                      node.side === "left" ? "text-right pr-4" : "text-left pl-4"
                    }`}
                  >
                    <div className="bg-card-dark border border-mid-gray rounded-xl p-4 inline-block max-w-[260px]">
                      <p className="text-sm text-body-text">{node.text}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className="w-3 h-3 rounded-full bg-green-brand"
                      style={{ boxShadow: "0 0 12px rgba(44, 201, 122, 0.4)" }}
                    />
                  </div>

                  {/* Time label */}
                  <div
                    className={`flex-1 ${
                      node.side === "left" ? "text-left pl-4" : "text-right pr-4"
                    }`}
                  >
                    <span className="text-xs text-muted-text font-medium">{node.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
