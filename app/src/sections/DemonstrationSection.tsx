import SectionHeader from "@/components/SectionHeader";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppConversation from "@/components/WhatsAppConversation";

const demoMessages = [
  { id: 1, sender: "producer" as const, text: "Apareceu ferrugem na soja depois da chuva", time: "14:32" },
  { id: 2, sender: "ana" as const, text: "Isso aumentou bastante nesses últimos dias 🌱\nVocê conseguiu aplicar preventivo antes da chuva?", time: "14:33" },
  { id: 3, sender: "producer" as const, text: "Ainda não", time: "14:33" },
  { id: 4, sender: "ana" as const, text: "Entendi 😄\nPode me mandar foto da folha?", time: "14:34" },
];

export default function DemonstrationSection() {
  return (
    <section
      id="demonstration"
      className="relative w-full py-20 md:py-32 bg-near-black border-t border-white/[0.03]"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(44, 201, 122, 0.06) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-[48rem] mx-auto px-6 md:px-8">
        <SectionHeader
          label="DEMONSTRAÇÃO"
          heading="Veja como a Ana conversa"
          align="center"
        />

        <ScrollReveal delay={0.3} scale={0.95}>
          <div className="flex justify-center">
            <WhatsAppConversation
              messages={demoMessages}
              showHeader
              showInput
              autoPlay
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <p className="text-center text-body-text max-w-[36rem] mx-auto mt-12 text-[1.0625rem] leading-relaxed">
            Conversas naturais, respostas rápidas e um relacionamento que evolui a cada dia. 
            A Ana entende o contexto da sua lavoura e acompanha você como uma verdadeira parceira.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
