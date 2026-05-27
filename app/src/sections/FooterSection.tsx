import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const footerLinks = [
  { label: "Funcionalidades", href: "#features" },
  { label: "Planos", href: "#plans" },
  { label: "Contato", href: "#footer" },
];

export default function FooterSection() {
  const openAnaChat = () => window.dispatchEvent(new Event("ana:open-chat"));
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="footer" className="relative w-full bg-dark border-t border-white/[0.05]">
      {/* Final CTA */}
      <div className="py-20 md:py-28">
        <div className="max-w-[85rem] mx-auto px-6 md:px-8 lg:px-12 text-center">
          <ScrollReveal>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-normal leading-[1.15] tracking-[-0.02em] text-light-text mb-6">
              Tenha a Ana ao seu lado no dia a dia do campo{" "}
              <span className="text-green-brand">🌱</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={openAnaChat}
                className="bg-green-brand text-dark font-medium px-8 py-4 rounded-xl inline-flex items-center gap-2 hover:bg-green-light hover:shadow-glow transition-all duration-200 hover:scale-[1.02] group"
              >
                Começar grátis
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <a
                href="https://wa.me/5518996308001?text=Ol%C3%A1%2C%20quero%20conhecer%20a%20Ana%20Agro%20%F0%9F%8C%B1"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-green-brand text-green-brand font-medium px-8 py-4 rounded-xl inline-flex items-center gap-2 hover:bg-green-brand/10 transition-all duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Abrir WhatsApp
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="border-t border-white/[0.05]">
        <div className="max-w-[85rem] mx-auto px-6 md:px-8 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Logo & description */}
            <div>
              <a href="#" className="flex items-center gap-2 text-light-text mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-green-brand">
                  <path
                    d="M12 2C8.5 2 6 5 6 8C6 12 9 15 12 18C15 15 18 12 18 8C18 5 15.5 2 12 2Z"
                    fill="currentColor"
                  />
                  <path d="M12 18V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="font-display text-xl tracking-tight">Ana Agro</span>
              </a>
              <p className="text-sm text-muted-text max-w-[16rem]">
                Sua agrônoma no WhatsApp. Inteligência artificial que acompanha produtores rurais todos os dias.
              </p>
            </div>

            {/* Navigation links */}
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-muted-text hover:text-light-text transition-colors duration-200 text-sm text-left"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="md:text-right">
              <a
                href="https://wa.me/5518996308001?text=Ol%C3%A1%2C%20quero%20conhecer%20a%20Ana%20Agro%20%F0%9F%8C%B1"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-green-brand text-green-brand hover:bg-green-brand/10 px-6 py-3 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-all duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-white/[0.05] text-center">
            <p className="text-xs text-muted-text">
              © 2024 Ana Agro. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
