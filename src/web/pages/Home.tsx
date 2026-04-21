import { useEffect, useRef, useState } from "react";

const WA_NUMBER = "5586990605090"; // 55 + DDD 86 + number (sem traços)
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Olá, vim pelo site da SamCell!")}`;
const INSTAGRAM_LINK = "https://instagram.com/sam_cell26";

// === Icons ===
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
    <circle cx="12" cy="18" r="1"/>
  </svg>
);
const BuyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
    <path d="M2 17l10 5 10-5"/>
    <path d="M2 12l10 5 10-5"/>
  </svg>
);
const WrenchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
    <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
  </svg>
);
const LaptopIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
    <path d="M20 16V7a2 2 0 00-2-2H6a2 2 0 00-2 2v9m16 0H4m16 0l1.28 2.55a1 1 0 01-.9 1.45H3.62a1 1 0 01-.9-1.45L4 16"/>
  </svg>
);
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const BatteryIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
    <rect x="2" y="7" width="18" height="10" rx="2" ry="2"/>
    <path d="M20 11h2v4h-2"/>
    <path d="M7 11v2M11 10v4M15 11v2"/>
  </svg>
);
const ScreenIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
    <rect x="5" y="2" width="14" height="20" rx="2"/>
    <path d="M9 7h6M9 11h6M9 15h4"/>
  </svg>
);
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);
const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-400">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

// === Scroll reveal hook ===
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// === Data ===
const services = [
  { icon: <PhoneIcon />, label: "Venda de Celulares", desc: "Novos e seminovos" },
  { icon: <BuyIcon />, label: "Compra de Usados", desc: "Avaliação na hora" },
  { icon: <WrenchIcon />, label: "Assistência Técnica", desc: "Reparo rápido e garantido" },
  { icon: <LaptopIcon />, label: "Conserto de Notebooks", desc: "Diagnóstico grátis" },
];

const serviceDetails = [
  { icon: <ScreenIcon />, title: "Troca de Tela", desc: "Reparamos telas quebradas ou com defeito. Peças de qualidade e garantia no serviço." },
  { icon: <BatteryIcon />, title: "Troca de Bateria", desc: "Bateria viciando ou não segurando carga? Substituímos com rapidez." },
  { icon: <WrenchIcon />, title: "Conserto Geral", desc: "Conector de carga, alto-falante, câmera, botões — resolvemos tudo." },
  { icon: <LaptopIcon />, title: "Formatação de Notebooks", desc: "Formatação completa, reinstalação de sistema e limpeza de vírus." },
  { icon: <BuyIcon />, title: "Compra de Usados", desc: "Tem um celular parado? Compramos! Avaliação gratuita e pagamento imediato." },
  { icon: <ShieldIcon />, title: "Garantia no Serviço", desc: "Todos os serviços têm garantia. Confiança e transparência em primeiro lugar." },
];

const products = [
  { name: "iPhone 11 64GB", price: "R$ 1.299", condition: "Usado", badge: "Destaque", stars: 5 },
  { name: "Samsung A54 128GB", price: "R$ 1.099", condition: "Usado", badge: "Oferta", stars: 5 },
  { name: "Moto G84 256GB", price: "R$ 899", condition: "Usado", badge: "", stars: 4 },
  { name: "Redmi Note 13 128GB", price: "R$ 749", condition: "Usado", badge: "Popular", stars: 5 },
  { name: "iPhone 8 Plus 64GB", price: "R$ 799", condition: "Usado", badge: "", stars: 4 },
  { name: "Samsung A34 128GB", price: "R$ 799", condition: "Usado", badge: "Novo", stars: 5 },
];

// === Components ===
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#produtos", label: "Produtos" },
    { href: "#contato", label: "Contato" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        background: scrolled ? "rgba(10,10,10,0.95)" : "rgba(10,10,10,0.7)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled ? "1px solid rgba(34,197,94,0.2)" : "1px solid transparent",
        transition: "all 0.3s",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          {/* Logo */}
          <a href="#inicio" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
            <img src="/samcell-logo.png" alt="SamCell Logo" style={{ height: "38px", width: "auto" }} />
          </a>

          {/* Desktop Nav */}
          <div style={{ display: "none", gap: "28px" }} className="md-nav">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{
              display: "none",
              padding: "10px 18px",
              fontSize: "0.85rem",
              textDecoration: "none",
              alignItems: "center",
              gap: "6px",
            }}
            className="btn-primary desktop-cta"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "16px", height: "16px" }}>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            style={{ background: "none", border: "none", color: "#22c55e", cursor: "pointer", padding: "4px" }}
            aria-label="Menu"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: "rgba(10,10,10,0.98)",
          borderTop: "1px solid rgba(34,197,94,0.15)",
          padding: "16px 20px 24px",
        }}>
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "14px 0",
                color: "#86efac",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "1.05rem",
                borderBottom: "1px solid rgba(34,197,94,0.08)",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginTop: "20px",
              padding: "14px",
              fontSize: "1rem",
              textDecoration: "none",
            }}
          >
            <WhatsAppIcon />
            Chamar no WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="hero-bg grid-pattern"
      style={{ minHeight: "100svh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "100px 20px 60px", textAlign: "center", position: "relative", overflow: "hidden" }}
    >
      {/* Decorative glow */}
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "600px", width: "100%" }}>
        {/* Logo */}
        <div className="animate-float" style={{ marginBottom: "28px" }}>
          <img
            src="/samcell-logo.png"
            alt="SamCell"
            style={{
              width: "min(340px, 88vw)",
              height: "auto",
              margin: "0 auto",
              display: "block",
              filter: "drop-shadow(0 0 28px rgba(34,197,94,0.35))",
            }}
          />
        </div>

        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "6px",
          background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)",
          borderRadius: "100px", padding: "6px 14px", marginBottom: "20px",
          fontSize: "0.8rem", color: "#86efac", fontWeight: 600,
        }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
          Camurupim - PI
        </div>

        <p style={{ fontSize: "clamp(1.05rem, 4vw, 1.3rem)", color: "#86efac", marginBottom: "6px", fontWeight: 600 }}>
          Compra, venda e consertos de
        </p>
        <p style={{ fontSize: "clamp(1.05rem, 4vw, 1.3rem)", color: "#f0fdf4", marginBottom: "32px", fontWeight: 500 }}>
          celulares e notebooks
        </p>

        {/* CTA Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "340px", margin: "0 auto" }}>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary animate-pulse-glow"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
              padding: "18px 24px", fontSize: "1.05rem", textDecoration: "none", borderRadius: "14px",
            }}
          >
            <WhatsAppIcon />
            Chamar no WhatsApp
          </a>
          <a
            href="#servicos"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: "16px 24px", fontSize: "1rem", textDecoration: "none", borderRadius: "14px",
              border: "1px solid rgba(34,197,94,0.3)", color: "#86efac", fontWeight: 600,
              transition: "all 0.2s",
            }}
          >
            Ver Serviços
          </a>
        </div>

        {/* Trust badges */}
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "40px", flexWrap: "wrap" }}>
          {["Atendimento Rápido", "Preço Justo", "Garantia"].map((t) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: "6px", color: "#6b7280", fontSize: "0.8rem" }}>
              <span style={{ color: "#22c55e" }}><CheckIcon /></span> {t}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: "30px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
        <span style={{ fontSize: "0.7rem", color: "#6b7280" }}>role para baixo</span>
        <div style={{
          width: "20px", height: "32px", border: "1.5px solid rgba(34,197,94,0.3)", borderRadius: "10px",
          display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "5px",
        }}>
          <div style={{
            width: "3px", height: "8px", background: "#22c55e", borderRadius: "2px",
            animation: "float 1.5s ease-in-out infinite",
          }} />
        </div>
      </div>
    </section>
  );
}

function ServicesHighlight() {
  return (
    <section style={{ background: "#0d0d0d", padding: "60px 20px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <RevealSection>
          <p style={{ textAlign: "center", color: "#22c55e", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "8px" }}>
            O que fazemos
          </p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.6rem, 5vw, 2.2rem)", marginBottom: "40px", color: "#f0fdf4" }}>
            Nossos Serviços
          </h2>
        </RevealSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px" }}>
          {services.map((s, i) => (
            <RevealSection key={s.label} delay={i * 80}>
              <div
                className="glass-card service-card"
                style={{ borderRadius: "16px", padding: "22px 16px", textAlign: "center" }}
              >
                <div style={{
                  width: "52px", height: "52px", borderRadius: "14px",
                  background: "rgba(34,197,94,0.1)", display: "flex", alignItems: "center",
                  justifyContent: "center", margin: "0 auto 12px", color: "#22c55e",
                }}>
                  {s.icon}
                </div>
                <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "#f0fdf4", marginBottom: "4px" }}>{s.label}</div>
                <div style={{ fontSize: "0.78rem", color: "#6b7280" }}>{s.desc}</div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="section" style={{ background: "#0a0a0a" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <RevealSection>
          <p style={{ textAlign: "center", color: "#22c55e", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "8px" }}>
            Quem somos
          </p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.6rem, 5vw, 2.2rem)", marginBottom: "32px", color: "#f0fdf4" }}>
            Sobre a SamCell
          </h2>

          <div className="glass-card" style={{ borderRadius: "20px", padding: "32px 24px", textAlign: "center" }}>
            <img
              src="/samcell-logo.png"
              alt="SamCell"
              style={{ width: "min(260px, 75vw)", height: "auto", margin: "0 auto 20px", display: "block", filter: "drop-shadow(0 0 12px rgba(34,197,94,0.3))" }}
            />
            <p style={{ fontSize: "1.05rem", color: "#d1fae5", lineHeight: 1.75, marginBottom: "20px" }}>
              Loja especializada em <strong style={{ color: "#22c55e" }}>celulares e notebooks</strong> em{" "}
              <strong style={{ color: "#22c55e" }}>Camurupim - PI</strong>, oferecendo serviços rápidos,
              confiáveis e com preço justo.
            </p>
            <p style={{ fontSize: "0.95rem", color: "#6b7280", lineHeight: 1.7 }}>
              Atendemos com transparência, qualidade nas peças e garantia em todos os serviços.
              Nossa missão é resolver o seu problema no menor tempo possível, com o melhor custo-benefício da região.
            </p>

            <hr className="green-divider" style={{ margin: "24px 0" }} />

            <div style={{ display: "flex", justifyContent: "center", gap: "32px", flexWrap: "wrap" }}>
              {[["5+", "Anos de experiência"], ["500+", "Clientes atendidos"], ["100%", "Garantia nos serviços"]].map(([num, label]) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#22c55e" }}>{num}</div>
                  <div style={{ fontSize: "0.75rem", color: "#6b7280", marginTop: "2px" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function ServiceDetails() {
  return (
    <section id="servicos" style={{ background: "#0d0d0d", padding: "60px 20px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <RevealSection>
          <p style={{ textAlign: "center", color: "#22c55e", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "8px" }}>
            Detalhes
          </p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.6rem, 5vw, 2.2rem)", marginBottom: "40px", color: "#f0fdf4" }}>
            O Que Consertamos
          </h2>
        </RevealSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "14px" }}>
          {serviceDetails.map((s, i) => (
            <RevealSection key={s.title} delay={i * 70}>
              <div
                className="glass-card service-card"
                style={{ borderRadius: "16px", padding: "24px" }}
              >
                <div style={{
                  display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px",
                }}>
                  <div style={{
                    width: "44px", height: "44px", borderRadius: "12px",
                    background: "rgba(34,197,94,0.1)", display: "flex", alignItems: "center",
                    justifyContent: "center", color: "#22c55e", flexShrink: 0,
                  }}>
                    {s.icon}
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#f0fdf4", fontFamily: "'Outfit', sans-serif" }}>{s.title}</h3>
                </div>
                <p style={{ fontSize: "0.85rem", color: "#9ca3af", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* CTA */}
        <RevealSection delay={200}>
          <div style={{
            marginTop: "36px", textAlign: "center",
            background: "rgba(34,197,94,0.05)", border: "1px solid rgba(34,197,94,0.2)",
            borderRadius: "20px", padding: "32px 24px",
          }}>
            <p style={{ color: "#86efac", marginBottom: "16px", fontSize: "1rem" }}>
              Não achou o que precisa? Fale com a gente!
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "14px 28px", fontSize: "0.95rem", textDecoration: "none", borderRadius: "12px",
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "18px", height: "18px" }}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chamar no WhatsApp
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="produtos" className="section" style={{ background: "#0a0a0a" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <RevealSection>
          <p style={{ textAlign: "center", color: "#22c55e", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "8px" }}>
            Estoque
          </p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.6rem, 5vw, 2.2rem)", marginBottom: "8px", color: "#f0fdf4" }}>
            Produtos em Estoque
          </h2>
          <p style={{ textAlign: "center", color: "#6b7280", marginBottom: "36px", fontSize: "0.9rem" }}>
            Consulte disponibilidade e preços atualizados pelo WhatsApp
          </p>
        </RevealSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "14px" }}>
          {products.map((p, i) => (
            <RevealSection key={p.name} delay={i * 60}>
              <div
                className="glass-card product-card"
                style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(34,197,94,0.12)" }}
              >
                {/* Image placeholder */}
                <div style={{
                  height: "140px",
                  background: "linear-gradient(135deg, rgba(34,197,94,0.06), rgba(34,197,94,0.02))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  borderBottom: "1px solid rgba(34,197,94,0.08)",
                  position: "relative",
                }}>
                  {p.badge && (
                    <div style={{
                      position: "absolute", top: "10px", right: "10px",
                      background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)",
                      borderRadius: "6px", padding: "3px 8px",
                      fontSize: "0.7rem", fontWeight: 700, color: "#22c55e",
                    }}>
                      {p.badge}
                    </div>
                  )}
                  <svg viewBox="0 0 24 24" fill="none" stroke="rgba(34,197,94,0.3)" strokeWidth="1" style={{ width: "60px", height: "60px" }}>
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                    <circle cx="12" cy="18" r="1"/>
                    <line x1="8" y1="5" x2="16" y2="5"/>
                  </svg>
                </div>

                <div style={{ padding: "16px" }}>
                  <h3 style={{ fontWeight: 700, fontSize: "0.95rem", color: "#f0fdf4", marginBottom: "6px", fontFamily: "'Outfit', sans-serif" }}>
                    {p.name}
                  </h3>
                  {/* Stars */}
                  <div style={{ display: "flex", gap: "2px", marginBottom: "10px" }}>
                    {Array.from({ length: p.stars }).map((_, j) => <StarIcon key={j} />)}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#22c55e" }}>{p.price}</div>
                      <div style={{
                        fontSize: "0.72rem", fontWeight: 600,
                        color: p.condition === "Novo" ? "#22c55e" : "#f59e0b",
                        background: p.condition === "Novo" ? "rgba(34,197,94,0.1)" : "rgba(245,158,11,0.1)",
                        border: `1px solid ${p.condition === "Novo" ? "rgba(34,197,94,0.2)" : "rgba(245,158,11,0.2)"}`,
                        borderRadius: "4px", padding: "2px 7px", display: "inline-block", marginTop: "4px",
                      }}>
                        {p.condition}
                      </div>
                    </div>
                    <a
                      href={`${WA_LINK}&text=${encodeURIComponent(`Olá, vim pelo site da SamCell! Tenho interesse no ${p.name}. Ainda está disponível?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)",
                        borderRadius: "10px", padding: "8px 12px",
                        fontSize: "0.78rem", fontWeight: 700, color: "#22c55e",
                        textDecoration: "none", transition: "all 0.2s",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Tenho interesse
                    </a>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" style={{ background: "#0d0d0d", padding: "60px 20px 80px" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <RevealSection>
          <p style={{ textAlign: "center", color: "#22c55e", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "8px" }}>
            Fale conosco
          </p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.6rem, 5vw, 2.2rem)", marginBottom: "36px", color: "#f0fdf4" }}>
            Contato
          </h2>
        </RevealSection>

        <RevealSection delay={80}>
          <div style={{ display: "grid", gap: "14px", marginBottom: "24px" }}>
            {/* WhatsApp */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card"
              style={{
                borderRadius: "16px", padding: "22px 20px",
                display: "flex", alignItems: "center", gap: "16px",
                textDecoration: "none", transition: "all 0.2s",
                border: "1px solid rgba(37,211,102,0.2)",
              }}
            >
              <div style={{
                width: "52px", height: "52px", borderRadius: "14px",
                background: "rgba(37,211,102,0.12)", display: "flex",
                alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <svg viewBox="0 0 24 24" fill="#25D366" style={{ width: "28px", height: "28px" }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: "#f0fdf4", fontSize: "0.95rem" }}>WhatsApp</div>
                <div style={{ color: "#25D366", fontSize: "1.05rem", fontWeight: 600, marginTop: "2px" }}>(86) 9906-0509</div>
                <div style={{ color: "#6b7280", fontSize: "0.78rem", marginTop: "2px" }}>Clique para iniciar conversa</div>
              </div>
              <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" style={{ width: "20px", height: "20px", opacity: 0.5 }}>
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </a>

            {/* Instagram */}
            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card"
              style={{
                borderRadius: "16px", padding: "22px 20px",
                display: "flex", alignItems: "center", gap: "16px",
                textDecoration: "none", transition: "all 0.2s",
                border: "1px solid rgba(131,58,180,0.2)",
              }}
            >
              <div style={{
                width: "52px", height: "52px", borderRadius: "14px",
                background: "rgba(131,58,180,0.1)", display: "flex",
                alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <svg viewBox="0 0 24 24" fill="url(#ig-grad)" style={{ width: "28px", height: "28px" }}>
                  <defs>
                    <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f09433"/>
                      <stop offset="25%" stopColor="#e6683c"/>
                      <stop offset="50%" stopColor="#dc2743"/>
                      <stop offset="75%" stopColor="#cc2366"/>
                      <stop offset="100%" stopColor="#bc1888"/>
                    </linearGradient>
                  </defs>
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: "#f0fdf4", fontSize: "0.95rem" }}>Instagram</div>
                <div style={{ color: "#e1306c", fontSize: "1.05rem", fontWeight: 600, marginTop: "2px" }}>@sam_cell26</div>
                <div style={{ color: "#6b7280", fontSize: "0.78rem", marginTop: "2px" }}>Siga para novidades e promoções</div>
              </div>
              <svg viewBox="0 0 24 24" fill="none" stroke="#e1306c" strokeWidth="2" style={{ width: "20px", height: "20px", opacity: 0.5 }}>
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </a>

            {/* Location */}
            <div
              className="glass-card"
              style={{
                borderRadius: "16px", padding: "22px 20px",
                display: "flex", alignItems: "center", gap: "16px",
                border: "1px solid rgba(34,197,94,0.15)",
              }}
            >
              <div style={{
                width: "52px", height: "52px", borderRadius: "14px",
                background: "rgba(34,197,94,0.1)", display: "flex",
                alignItems: "center", justifyContent: "center", color: "#22c55e", flexShrink: 0,
              }}>
                <MapPinIcon />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "#f0fdf4", fontSize: "0.95rem" }}>Localização</div>
                <div style={{ color: "#86efac", fontSize: "1rem", fontWeight: 600, marginTop: "2px" }}>PI-210, Cajueiro da Praia - PI</div>
                <div style={{ color: "#6b7280", fontSize: "0.78rem", marginTop: "2px" }}>CEP: 64222-000</div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(34,197,94,0.15)", height: "220px", position: "relative" }}>
            <iframe
              src="https://maps.google.com/maps?q=Sam+Cell,+PI-210,+Cajueiro+da+Praia+-+PI,+64222-000&z=15&output=embed"
              width="100%"
              height="220"
              style={{ border: 0, display: "block", filter: "invert(85%) hue-rotate(155deg) saturate(0.7)" }}
              loading="lazy"
              title="Mapa Sam Cell - Cajueiro da Praia PI"
            />
          </div>

          {/* Final CTA */}
          <div style={{ marginTop: "24px", textAlign: "center" }}>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{
                display: "inline-flex", alignItems: "center", gap: "10px",
                padding: "18px 36px", fontSize: "1.05rem", textDecoration: "none",
                borderRadius: "14px", width: "100%", maxWidth: "400px",
                justifyContent: "center",
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "22px", height: "22px" }}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chamar no WhatsApp agora
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      background: "#050505",
      borderTop: "1px solid rgba(34,197,94,0.1)",
      padding: "32px 20px",
      textAlign: "center",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>
        <img src="/samcell-logo.png" alt="SamCell" style={{ height: "44px", width: "auto", filter: "drop-shadow(0 0 8px rgba(34,197,94,0.3))" }} />
      </div>
      <p style={{ color: "#6b7280", fontSize: "0.8rem", marginBottom: "4px" }}>
        Compra, venda e consertos de celulares e notebooks
      </p>
      <p style={{ color: "#4b5563", fontSize: "0.75rem" }}>
        PI-210, Cajueiro da Praia - PI, 64222-000 · (86) 9906-0509
      </p>
      <p style={{ color: "#374151", fontSize: "0.72rem", marginTop: "16px" }}>
        © 2025 SamCell. Todos os direitos reservados.
      </p>
    </footer>
  );
}

function WhatsAppFAB() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab animate-pulse-glow"
      aria-label="Chamar no WhatsApp"
      title="Chamar no WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}

// === Main Page ===
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ServicesHighlight />
        <About />
        <ServiceDetails />
        <Products />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
