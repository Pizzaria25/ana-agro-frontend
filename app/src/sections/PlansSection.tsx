import SectionHeader from "@/components/SectionHeader";
import ScrollReveal from "@/components/ScrollReveal";
import PricingCard from "@/components/PricingCard";

export default function PlansSection() {
  const openAnaChat = () => window.dispatchEvent(new Event("ana:open-chat"));

  return (
    <section
      id="plans"
      className="relative w-full py-20 md:py-32 bg-dark"
    >
      {/* Ambient glow behind Pro card */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 50%, rgba(44, 201, 122, 0.08) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-[64rem] mx-auto px-6 md:px-8 lg:px-12">
        <SectionHeader
          label="PLANOS"
          heading="Escolha seu plano"
          subheading="Comece grátis e evolua quando quiser."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-[48rem] mx-auto">
          <ScrollReveal x={-20} delay={0}>
            <PricingCard
              name="Gratuito"
              price="R$ 0/mês"
              description="Comece a conhecer a Ana."
              features={[
                "Acesso limitado no site",
                "Perguntas básicas",
                "Sem WhatsApp",
              ]}
              ctaText="Começar grátis"
              ctaStyle="ghost"
              onClick={openAnaChat}
            />
          </ScrollReveal>

          <ScrollReveal x={20} delay={0.15}>
            <PricingCard
              name="Pro"
              price="R$ 49/mês"
              description="A experiência completa no WhatsApp."
              features={[
                "WhatsApp liberado",
                "Memória completa",
                "Continuidade das conversas",
                "Acesso prioritário",
                "Possibilidade de falar com Rodolfo",
              ]}
              ctaText="Assinar Pro"
              ctaStyle="primary"
              onClick={() => window.open("https://wa.me/5518996308001?text=Ol%C3%A1%2C%20quero%20assinar%20o%20plano%20Pro%20da%20Ana%20Agro", "_blank")}
              highlighted
              badge="MAIS POPULAR"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
