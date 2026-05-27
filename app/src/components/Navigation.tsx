import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Funcionalidades", href: "#features" },
  { label: "Planos", href: "#plans" },
  { label: "Contato", href: "#footer" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);

    const el = document.querySelector(href);

    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openAnaChat = () => {
    setMenuOpen(false);
    window.location.href = "/chat";
  };

  return (
    <>
      <nav
        className={`fixed left-0 right-0 top-0 z-[500] transition-all duration-300 ${
          scrolled
            ? "border-b border-white/5 bg-dark/90 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[85rem] px-6 md:px-8 lg:px-12">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-2 text-light-text"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-green-brand"
              >
                <path
                  d="M12 2C8.5 2 6 5 6 8C6 12 9 15 12 18C15 15 18 12 18 8C18 5 15.5 2 12 2Z"
                  fill="currentColor"
                />

                <path
                  d="M12 18V22"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <span className="font-display text-xl tracking-tight">
                Ana Agro
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-sm font-medium text-muted-text transition-colors duration-200 hover:text-light-text"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <button
                onClick={openAnaChat}
                className="group flex items-center gap-2 rounded-xl border border-green-brand px-5 py-2.5 text-sm font-medium text-green-brand transition-all duration-200 hover:bg-green-brand/10"
              >
                Experimentar grátis

                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(true)}
              className="p-2 text-light-text md:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[550] bg-black/60 transition-opacity duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div
        className={`fixed bottom-0 right-0 top-0 z-[560] w-[280px] transform bg-near-black transition-transform duration-300 ease-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6">
          <div className="mb-8 flex justify-end">
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 text-light-text"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-left text-lg font-medium text-light-text transition-colors hover:text-green-brand"
              >
                {link.label}
              </button>
            ))}

            <button
              onClick={openAnaChat}
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-green-brand px-6 py-3 text-center font-medium text-dark"
            >
              Experimentar grátis

              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}