import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MapPin, QrCode, Smartphone, Users } from "lucide-react";
import { pages, type PageKey } from "@/data/site";
import { useAcercaMotion } from "@/hooks/use-acerca-motion";
import construction from "@/assets/construction-supervisor.jpg";
import restaurant from "@/assets/restaurant-team.jpg";
import office from "@/assets/office-team.jpg";
import { DemoCTA, PageLink, SiteFooter, SiteHeader } from "./site-shell";
import { AttendanceDemo, InterestForm, SolutionDemo } from "./demos";
import {
  ClosingSection,
  DashboardSection,
  EcosystemSection,
  EvidenceSection,
  FAQSection,
  HomeHero,
  PhysicalSection,
  PlansSection,
  Problems,
  ReformSection,
  SectorsSection,
  StorySection,
} from "./sections";
export function HomePage() {
  const ref = useAcercaMotion();
  return (
    <div ref={ref}>
      <SiteHeader />
      <main>
        <HomeHero />
        <ReformSection />
        <Problems />
        <StorySection />
        <SectorsSection />
        <DashboardSection />
        <EvidenceSection />
        <EcosystemSection />
        <PhysicalSection />
        <PlansSection />
        <FAQSection />
        <ClosingSection />
        <section className="section">
          <div className="container-shell product-split">
            <div>
              <span className="eyebrow text-primary">HABLEMOS DE TU EQUIPO</span>
              <h2 className="section-heading">¿Qué necesitas conectar?</h2>
              <p className="section-lead">
                Explora la solicitud de interés comercial. Este formulario no envía información.
              </p>
            </div>
            <InterestForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
export function InteriorPage({ page }: { page: PageKey }) {
  const p = pages[page];
  const ref = useAcercaMotion();
  const image =
    p.kind === "restaurant" || p.kind === "menu"
      ? restaurant
      : p.kind === "office" || p.kind === "about"
        ? office
        : construction;
  const hasPhoto = ["product", "construction", "restaurant", "office", "about"].includes(p.kind);
  return (
    <div ref={ref}>
      <SiteHeader />
      <main>
        <section className="inner-hero">
          <div className="container-shell">
            <div className="breadcrumb">
              <Link to="/">Inicio</Link>
              <span>/</span>
              <span>{p.title}</span>
            </div>
            <span className="eyebrow text-primary" data-hero-reveal>
              {p.eyebrow}
            </span>
            <h1 data-hero-reveal>{p.headline}</h1>
            <p className="section-lead" data-hero-reveal>
              {p.description}
            </p>
            {hasPhoto && (
              <div className="hero-buttons">
                <DemoCTA />
                <PageLink page="demostraciones" className="text-link">
                  Explorar demostraciones <ArrowRight size={15} />
                </PageLink>
              </div>
            )}
            <p className="form-note">
              {["product", "construction", "office"].includes(p.kind)
                ? "Checador Acerca está en desarrollo. Las capacidades de marcaje y reportes son prototipos, no servicios publicados."
                : "Propuesta comercial de ACERCA · Sin contratación ni operaciones reales."}
            </p>
          </div>
        </section>
        {hasPhoto && (
          <div className="container-shell pt-10">
            <img
              src={image}
              className="inner-photo rounded-md"
              loading="lazy"
              alt={`Escenario de trabajo para ${p.title}`}
              width={1200}
              height={800}
            />
          </div>
        )}
        {p.points.length > 0 && (
          <section className="section">
            <div className="container-shell">
              <span className="eyebrow text-primary">PENSADO PARA TU REALIDAD</span>
              <h2 className="section-heading">
                {page === "constructoras"
                  ? "De una obra a otra. Sin perder el control."
                  : page === "restaurantes"
                    ? "De la operación a la experiencia del cliente."
                    : page === "reforma-laboral"
                      ? "Qué cambia y qué conviene revisar."
                      : "Lo esencial, conectado."}
              </h2>
              <ul className="product-list">
                {p.points.map((x) => (
                  <li key={x}>
                    <Check />
                    {x}
                  </li>
                ))}
              </ul>
              {page === "checador" && (
                <div className="legal-note">
                  <strong>Estado real del producto</strong>
                  <p>
                    Identidad, autenticación de empleados, entidades patronales, relaciones
                    laborales, numeración e historial implementados y validados localmente.
                    Marcajes, geocercas, QR dinámico, jornadas, Web Push, operación offline y
                    reportes definitivos están previstos, pero no publicados comercialmente.
                  </p>
                </div>
              )}
              {page === "constructoras" && <ConstructionScenario />}
              {page === "restaurantes" && (
                <div className="feature-grid">
                  <article className="feature-item">
                    <Users />
                    <h3>Tu equipo, organizado.</h3>
                    <p>
                      Consulta el prototipo de turnos, descansos e incidencias de Checador Acerca.
                    </p>
                    <PageLink page="demostraciones" className="text-link">
                      Ver el prototipo <ArrowRight size={14} />
                    </PageLink>
                  </article>
                  <article className="feature-item">
                    <QrCode />
                    <h3>La mesa, conectada.</h3>
                    <p>
                      Menú digital y reseñas desde soportes QR y NFC, comercialmente diferenciados.
                    </p>
                    <PageLink page="menu-digital" className="text-link">
                      Explorar el menú <ArrowRight size={14} />
                    </PageLink>
                  </article>
                  <article className="feature-item">
                    <Smartphone />
                    <h3>Motivos para volver.</h3>
                    <p>
                      Combina fidelización y micrositio en un mismo ecosistema, sin reemplazo
                      obligatorio de tu punto de venta.
                    </p>
                    <PageLink page="fidelizacion" className="text-link">
                      Explorar fidelización <ArrowRight size={14} />
                    </PageLink>
                  </article>
                </div>
              )}
            </div>
          </section>
        )}
        {p.kind === "legal" && (
          <>
            <ReformSection full />
            <section className="section section-soft">
              <div className="container-shell">
                <h2 className="section-heading">Registro electrónico: alcance y límites.</h2>
                <p className="section-lead">
                  La fracción XXXIV del artículo 132 contempla registrar electrónicamente la jornada
                  de cada persona trabajadora, incluyendo inicio y finalización, y proporcionarla a
                  la autoridad cuando se requiera.
                </p>
                <p className="legal-note">
                  El ámbito de aplicación y las excepciones dependen de las disposiciones generales
                  de la STPS. La reducción de la jornada no implica disminuir sueldos, salarios o
                  prestaciones según el decreto. Verifica siempre la versión vigente de las
                  disposiciones antes de tomar decisiones. Las funciones mostradas por ACERCA son
                  prototipos y no garantizan automáticamente el valor probatorio de un registro.
                </p>
              </div>
            </section>
          </>
        )}
        {["product", "construction"].includes(p.kind) && (
          <>
            <StorySection />
            <DashboardSection />
            <EvidenceSection />
          </>
        )}
        {p.kind === "office" && <DashboardSection />}
        {p.kind === "restaurant" && <EcosystemSection />}
        {p.kind === "ecosystem" && (
          <>
            <EcosystemSection />
            <SectorsSection />
          </>
        )}
        {p.kind === "plans" && <PlansSection />}
        {p.kind === "demo" && (
          <section className="section">
            <div className="container-shell">
              <AttendanceDemo />
            </div>
          </section>
        )}
        {p.kind === "faq" && <FAQSection full />}
        {p.kind === "contact" && (
          <section className="section">
            <div className="container-shell">
              <InterestForm />
            </div>
          </section>
        )}
        {["menu", "loyalty", "agenda", "solution", "links", "reviews"].includes(p.kind) && (
          <section className="section">
            <div className="container-shell">
              <span className="eyebrow text-primary">UNA EXPERIENCIA PARA EXPLORAR</span>
              <SolutionDemo kind={p.kind} />
              <p className="form-note">
                Esta pantalla es una representación de ejemplo, no una conexión al servicio real ni
                una garantía de disponibilidad comercial de cada función.
              </p>
              <DemoCTA />
            </div>
          </section>
        )}
        {p.kind === "about" && (
          <>
            <EcosystemSection />
            <section className="section">
              <div className="container-shell">
                <h2 className="section-heading">Construimos desde lo cotidiano.</h2>
                <p className="section-lead">
                  Una mesa, una puerta, un equipo de trabajo: cada punto de contacto puede conectar
                  con mejores herramientas. La plataforma evoluciona hacia una operación más amplia,
                  con Checador como nuevo producto estratégico.
                </p>
                <PageLink page="contacto" className="text-link">
                  Conversemos <ArrowRight size={15} />
                </PageLink>
              </div>
            </section>
          </>
        )}
        {!["contact", "faq", "legal"].includes(p.kind) && <ClosingSection />}
      </main>
      <SiteFooter />
    </div>
  );
}
function ConstructionScenario() {
  return (
    <div className="mt-10">
      <span className="demo-label">CONSTRUCTORA FICTICIA · ESCENARIO PREVISTO</span>
      <h3 className="text-2xl mt-5 mb-5">Tres centros. Una jornada continua.</h3>
      <div className="feature-grid">
        <article className="feature-item">
          <MapPin />
          <h3>07:02 · Obra Norte</h3>
          <p>
            Daniel inicia su jornada mediante una placa QR reutilizable y su navegador previamente
            vinculado.
          </p>
        </article>
        <article className="feature-item">
          <Users />
          <h3>11:30 · Obra Centro</h3>
          <p>
            La cuadrilla cambia de obra. El traslado no cierra automáticamente la jornada. El
            residente puede asistir la captura con una terminal portátil.
          </p>
        </article>
        <article className="feature-item">
          <Smartphone />
          <h3>15:00 · Obra Sur</h3>
          <p>
            Sin conexión en este escenario: un dispositivo autorizado guarda el comprobante local.
            La recepción se confirma después de sincronizar.
          </p>
        </article>
      </div>
      <p className="form-note">
        Los centros temporales, las geocercas configurables y el modo offline son capacidades
        previstas. No se solicita ubicación real en esta propuesta.
      </p>
    </div>
  );
}
