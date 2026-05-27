import { Brain, MessageCircle, Smartphone, Sprout, Users, Zap, Target, Headphones } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import ScrollReveal from "@/components/ScrollReveal";
import FeatureCard from "@/components/FeatureCard";

const features = [
  {
    icon: Brain,
    title: "Memória inteligente",
    description: "A Ana lembra de todas as suas conversas, condições do solo, pragas anteriores e decisões tomadas.",
    variant: "gradient" as const,
    className: "md:col-span-1",
  },
  {
    icon: MessageCircle,
    title: "Conversa natural",
    description: "Fale como falaria com qualquer pessoa. A Ana entende linguagem informal, gírias e contexto rural.",
    variant: "gradient2" as const,
    className: "md:col-span-1",
  },
  {
    icon: Smartphone,
    title: "WhatsApp integrado",
    description: "Sem apps para instalar. A Ana vive no seu WhatsApp, sempre a um toque de distância.",
    variant: "gradient" as const,
    className: "md:row-span-2",
  },
  {
    icon: Sprout,
    title: "Acompanhamento agrícola",
    description: "Acompanhe o ciclo completo da sua lavoura, desde o plantio até a colheita, com orientações personalizadas.",
    variant: "gradient2" as const,
    className: "md:col-span-1",
  },
  {
    icon: Users,
    title: "Atendimento humano com Rodolfo",
    description: "Precisa falar com um humano? O Rodolfo está disponível para casos especiais e orientações avançadas.",
    variant: "gradient" as const,
    className: "md:col-span-1",
  },
  {
    icon: Zap,
    title: "Respostas rápidas",
    description: "Respostas em segundos, não em horas.",
    variant: "default" as const,
    className: "md:col-span-1",
  },
  {
    icon: Target,
    title: "Agricultura de precisão",
    description: "Dados e análises para decisões mais assertivas.",
    variant: "default" as const,
    className: "md:col-span-1",
  },
  {
    icon: Headphones,
    title: "Suporte técnico diário",
    description: "Suporte todos os dias, sempre que precisar.",
    variant: "default" as const,
    className: "md:col-span-1",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative w-full py-20 md:py-32 bg-dark"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(44, 201, 122, 0.05) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-[85rem] mx-auto px-6 md:px-8 lg:px-12">
        <SectionHeader
          label="RECURSOS"
          heading="Tudo que a Ana faz por você"
          subheading="Uma assistente agrícola completa, disponível 24 horas no seu WhatsApp."
          align="center"
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <ScrollReveal
              key={feature.title}
              delay={index * 0.08}
              y={30}
              className={feature.className}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                variant={feature.variant}
                className="h-full"
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
