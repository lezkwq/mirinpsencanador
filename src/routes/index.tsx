import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  Droplets,
  Wrench,
  MessageCircle,
  MapPin,
  Phone,
  Star,
  Quote,
  ShieldCheck,
  CheckCheck,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { business, navigation } from "@/lib/business";
import heroAsset from "@/assets/plumbing.webp.asset.json";
import detailAsset from "@/assets/bathroom.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mirin Ps Encanador | Encanamento e reparos em Blumenau" },
      {
        name: "description",
        content:
          "Encanamento e reparos hidráulicos em Blumenau e Itoupavazinha. Conheça a Mirin Ps Encanador e consulte atendimento pelo WhatsApp (47) 99268-0053.",
      },
      { property: "og:title", content: "Mirin Ps Encanador — Blumenau" },
      {
        property: "og:description",
        content:
          "Encanamento e reparos com cuidado em cada detalhe. Entre em contato e consulte a disponibilidade.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Plumber",
          name: business.name,
          telephone: "+5547992680053",
          address: {
            "@type": "PostalAddress",
            streetAddress: "R. Jardim Germânico, 864 - Itoupavazinha",
            addressLocality: "Blumenau",
            addressRegion: "SC",
            postalCode: "89066-321",
            addressCountry: "BR",
          },
          hasMap: business.maps,
        }),
      },
    ],
  }),
  component: Index,
});

function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label="Mirin Ps Encanador — início">
      <Droplets className="brand-symbol" strokeWidth={1.7} />
      <div className="brand-name">
        Mirin Ps<span>Encanador</span>
      </div>
    </a>
  );
}
function ContactButton({ children = "Solicitar atendimento" }: { children?: React.ReactNode }) {
  return (
    <Button variant="brand" asChild>
      <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRight />
      </a>
    </Button>
  );
}
function CircleLink({ href, label }: { href: string; label: string }) {
  return (
    <Button variant="circle" asChild>
      <a
        href={href}
        aria-label={label}
        title={label}
        {...(href.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <ArrowUpRight />
      </a>
    </Button>
  );
}
function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} />
      ))}
    </div>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    document.documentElement.classList.add("motion-ready");
    const sections = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    navigation.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) sections.observe(element);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      sections.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);
  return (
    <div className="site">
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map((item) => (
              <a
                key={item.id}
                className={active === item.id ? "active" : ""}
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="circle"
                className="header-menu"
                aria-label="Abrir menu"
                title="Abrir menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="menu-panel">
              <SheetTitle>Mirin Ps Encanador</SheetTitle>
              <SheetDescription className="sr-only">Navegação do site e contato</SheetDescription>
              <nav className="menu-links" aria-label="Menu">
                {navigation.map((item) => (
                  <SheetClose asChild key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </SheetClose>
                ))}
              </nav>
              <ContactButton>Chamar no WhatsApp</ContactButton>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <main>
        <section id="inicio" className="hero">
          <img
            className="hero-photo"
            src={heroAsset.url}
            alt="Imagem ilustrativa de mãos realizando um reparo em tubulação de uma pia"
            width="1672"
            height="941"
            fetchPriority="high"
          />
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Encanador em Blumenau · SC</p>
              <h1>
                Encanamento e reparos
                <br />
                com cuidado em
                <br />
                <span className="accent">cada detalhe.</span>
              </h1>
              <p className="hero-description">
                Mirin Ps Encanador. Serviços de encanamento e reparos em Blumenau, com contato
                direto para entender sua necessidade e combinar o atendimento.
              </p>
              <div className="hero-actions">
                <ContactButton />
                <Button variant="hero" asChild>
                  <a href="#servicos">
                    Conhecer os serviços
                    <ArrowRight />
                  </a>
                </Button>
              </div>
              <a
                className="hero-reputation"
                href={business.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>
                  4,9<span className="text-lg">/5</span>
                </strong>
                <div>
                  <Stars />
                  <small>No Google · 44 avaliações</small>
                </div>
              </a>
            </div>
            <aside className="hero-aside">
              <div className="hero-feature">
                <img
                  src={detailAsset.url}
                  alt="Imagem ilustrativa de torneira e cuba em um banheiro"
                  width="1536"
                  height="1024"
                />
                <div className="feature-caption">
                  <div>
                    <h3>Cuidado que faz diferença</h3>
                    <p>Encanamento e reparos hidráulicos</p>
                  </div>
                  <CircleLink href="#sobre" label="Conhecer a Mirin Ps Encanador" />
                </div>
              </div>
              <a
                className="hero-callout"
                href={business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={22} />
                <h3>
                  O primeiro passo
                  <br />é uma boa conversa.
                </h3>
                <span className="underlink">
                  Conte o que você precisa
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </aside>
          </div>
          <span className="photo-note">Fotografias ilustrativas do segmento</span>
        </section>
        <section className="wrap stats" aria-label="Informações públicas">
          <div className="stat">
            <strong>
              4,9<span className="text-2xl">/5</span>
            </strong>
            <span>Avaliação no Google</span>
          </div>
          <div className="stat">
            <strong>44</strong>
            <span>Avaliações públicas</span>
          </div>
          <div className="stat">
            <strong>Blumenau</strong>
            <span>Santa Catarina</span>
          </div>
        </section>
        <div className="wrap highlights reveal">
          <article className="highlight">
            <div className="highlight-top">
              <div>
                <h3>Serviços de encanamento</h3>
                <p>Atenção à sua necessidade.</p>
              </div>
              <CircleLink href={business.whatsapp} label="Consultar serviços de encanamento" />
            </div>
            <div className="highlight-image">
              <img
                src={detailAsset.url}
                alt="Torneira e pia, imagem ilustrativa de encanamento"
                width="1536"
                height="1024"
                loading="lazy"
              />
            </div>
          </article>
          <article className="highlight">
            <div className="highlight-top">
              <div>
                <h3>Reparos hidráulicos</h3>
                <p>Cuidado com cada detalhe.</p>
              </div>
              <CircleLink href={business.whatsapp} label="Consultar reparos hidráulicos" />
            </div>
            <div className="highlight-image">
              <img
                src={heroAsset.url}
                alt="Ferramenta utilizada em tubulação, imagem ilustrativa de reparos"
                width="1672"
                height="941"
                loading="lazy"
              />
            </div>
          </article>
          <article className="highlight contact-highlight">
            <MessageCircle size={27} />
            <h3>
              Conte o que você
              <br />
              precisa resolver.
            </h3>
            <p>Uma conversa direta para entender a situação e combinar os próximos passos.</p>
            <a
              className="underlink"
              href={business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Vamos conversar
              <ArrowUpRight size={16} />
            </a>
          </article>
        </div>
        <section id="sobre" className="section wrap reveal">
          <div className="section-heading">
            <div className="eyebrow">
              Sobre a<br />
              Mirin Ps Encanador
            </div>
            <div>
              <h2>
                Um bom reparo começa com atenção
                <br className="hidden lg:block" /> ao que realmente precisa ser resolvido.
              </h2>
              <p>
                A Mirin Ps Encanador atua com serviços de encanamento e reparos hidráulicos em
                Blumenau. O contato direto facilita a compreensão do que você precisa e o
                alinhamento das informações para o atendimento.
              </p>
            </div>
          </div>
          <div className="about-layout">
            <div>
              <img
                className="about-photo"
                src={detailAsset.url}
                alt="Ambiente de banheiro com instalações hidráulicas, fotografia ilustrativa"
                width="1536"
                height="1024"
                loading="lazy"
              />
              <p className="image-caption">Imagem ilustrativa de instalações hidráulicas.</p>
            </div>
            <div className="values">
              {[
                {
                  Icon: MessageCircle,
                  title: "Atenção ao serviço",
                  text: "Comunicação clara para entender a necessidade apresentada e conversar sobre o atendimento.",
                },
                {
                  Icon: ShieldCheck,
                  title: "Cuidado na execução",
                  text: "Qualidade e organização são aspectos destacados por clientes nas avaliações públicas.",
                },
                {
                  Icon: CheckCheck,
                  title: "Contato direto",
                  text: "Explique a situação e consulte a disponibilidade diretamente pelo WhatsApp.",
                },
              ].map((v, i) => (
                <div className="value" key={v.title}>
                  <v.Icon />
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.text}</p>
                  </div>
                  <span className="number">0{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="servicos" className="section services">
          <div className="wrap reveal">
            <div className="section-heading">
              <div className="eyebrow">O que você precisa?</div>
              <div>
                <h2>
                  Encanamento e<br />
                  reparos hidráulicos.
                </h2>
                <p>
                  Cada situação merece atenção. Entre em contato para explicar sua necessidade e
                  consultar as possibilidades de atendimento.
                </p>
              </div>
            </div>
            <div className="services-grid">
              {[
                {
                  Icon: Droplets,
                  title: "Serviços de encanamento",
                  text: "Converse sobre sua necessidade de encanamento e alinhe os detalhes diretamente.",
                },
                {
                  Icon: Wrench,
                  title: "Reparos hidráulicos",
                  text: "Descreva o que precisa ser reparado para consultar o atendimento adequado à situação.",
                },
                {
                  Icon: MessageCircle,
                  title: "Vamos entender o problema",
                  text: "Compartilhe as informações e, quando ajudar, envie fotos para explicar melhor o que aconteceu.",
                },
              ].map((service) => (
                <article className="service" key={service.title}>
                  <service.Icon />
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a
                    className="underlink"
                    href={business.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Consultar atendimento
                    <ArrowUpRight size={16} />
                  </a>
                </article>
              ))}
            </div>
            <div className="process">
              <h3>Uma conversa. Três passos simples.</h3>
              <div className="process-grid">
                {[
                  {
                    title: "Explique o que aconteceu",
                    text: "Envie uma mensagem e descreva o problema.",
                  },
                  {
                    title: "Compartilhe os detalhes",
                    text: "Quando ajudar, envie fotos ou vídeos pelo WhatsApp.",
                  },
                  {
                    title: "Combine o atendimento",
                    text: "Consulte a disponibilidade e alinhe as informações diretamente.",
                  },
                ].map((step, i) => (
                  <div className="step" key={step.title}>
                    <span className="step-number">0{i + 1}</span>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="avaliacoes" className="section reviews">
          <div className="wrap reveal">
            <div className="section-heading">
              <div>
                <div className="eyebrow">Quem já entrou em contato</div>
                <h2>
                  Confiança construída
                  <br />
                  em cada experiência.
                </h2>
              </div>
              <div className="review-summary">
                <div className="review-score">
                  <strong>4,9</strong>
                  <span>/ 5 no Google</span>
                </div>
                <p>44 avaliações públicas no perfil informado.</p>
                <a
                  className="underlink"
                  href={business.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver todas as avaliações no Google
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="review-grid">
              {[
                {
                  name: "André Felipe Machado",
                  text: "Atendimento rápido pontual trabalho super bem feito de elétrica e hidráulica. Preço justo.",
                },
                {
                  name: "Joice Mara Espindola",
                  text: "Super recomendo, agilidade, qualidade realmente ótimo atendimento.",
                },
                { name: "Ilido Testoni", text: "Ótimo serviço, atendimento e profissionais." },
              ].map((review) => (
                <article className="review" key={review.name}>
                  <Quote className="quote-icon" />
                  <blockquote>“{review.text}”</blockquote>
                  <cite>{review.name}</cite>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="cta">
          <div className="wrap cta-inner reveal">
            <div>
              <h2>Precisa de um encanador em Blumenau?</h2>
              <p>
                Entre em contato, explique o que precisa e consulte a disponibilidade para
                atendimento.
              </p>
            </div>
            <ContactButton>Chamar no WhatsApp</ContactButton>
          </div>
        </section>
        <section id="contato" className="section contact wrap reveal">
          <div className="contact-layout">
            <div>
              <div className="eyebrow">Perto de você, em Blumenau</div>
              <h2>Vamos conversar?</h2>
              <div className="contact-info">
                <div className="info-row">
                  <MapPin />
                  <div>
                    <strong>Mirin Ps Encanador</strong>
                    <p>{business.address}</p>
                    <small>Endereço cadastrado no perfil público.</small>
                  </div>
                </div>
                <div className="info-row">
                  <Phone />
                  <div>
                    <a href={business.telephone}>
                      <strong>{business.phone}</strong>
                    </a>
                    <p>Consulte a disponibilidade pelo WhatsApp.</p>
                  </div>
                </div>
              </div>
              <div className="contact-actions">
                <ContactButton>WhatsApp</ContactButton>
                <Button variant="brand" className="phone-button" asChild>
                  <a href={business.telephone}>
                    <Phone />
                    Ligar agora
                  </a>
                </Button>
              </div>
            </div>
            <div className="map-frame">
              <div className="location-panel">
                <MapPin />
                <h3>Itoupavazinha, Blumenau</h3>
                <p>
                  R. Jardim Germânico, 864
                  <br />
                  Blumenau — SC · 89066-321
                </p>
                <small>Endereço cadastrado no perfil público.</small>
              </div>
              <a
                className="map-link"
                href={business.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Abrir rota no Google Maps</span>
                <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <Brand />
              <p className="footer-description">
                Serviços de encanamento e reparos hidráulicos em Blumenau, Santa Catarina.
              </p>
            </div>
            <nav className="footer-links" aria-label="Navegação do rodapé">
              {navigation.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="footer-contact">
              <a href={business.telephone}>{business.phone}</a>
              <br />
              <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
                Fale pelo WhatsApp ↗
              </a>
              <p>{business.address}</p>
              <a href={business.maps} target="_blank" rel="noopener noreferrer">
                Ver no Google Maps ↗
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Mirin Ps Encanador. Todos os direitos reservados.</span>
            <a href="#inicio" className="flex items-center gap-2">
              Voltar ao início
              <ChevronDown size={12} className="rotate-180" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
