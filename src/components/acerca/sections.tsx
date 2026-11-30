import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronRight,
  Clock3,
  FileCheck2,
  Fingerprint,
  MapPin,
  Plus,
  QrCode,
  Radio,
  ShieldCheck,
  Smartphone,
  Users,
  WifiOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import construction from "@/assets/construction-supervisor.jpg";
import restaurant from "@/assets/restaurant-team.jpg";
import office from "@/assets/office-team.jpg";
import physical from "@/assets/physical-products.jpg";
import { faqs, officialSource, plans, transition } from "@/data/site";
import { DemoCTA, PageLink } from "./site-shell";
export function ProductPhone() {
  return (
    <div className="hero-phone" aria-label="Pantalla de demostración de Checador Acerca">
      <div className="phone-screen">
        <div className="phone-island" />
        <div className="phone-top">
          <span>7:02</span>
          <span className="flex gap-1">
            <Radio size={9} />
            <WifiOff size={9} />
          </span>
        </div>
        <div className="phone-brand">
          acerca<span> / checador</span>
        </div>
        <div className="phone-success">
          <Check size={26} />
        </div>
        <div className="phone-entry">Entrada registrada</div>
        <div className="phone-caption">Que tengas un gran día, Daniel.</div>
        <div className="phone-time">
          07:02 <small>h</small>
        </div>
        <div className="phone-details">
          <div>
            <span>Empleado</span>
            <strong>024 · Daniel R.</strong>
          </div>
          <div>
            <span>Centro de trabajo</span>
            <strong>Obra Norte</strong>
          </div>
          <div>
            <span>Modalidad</span>
            <strong>QR · Ejemplo</strong>
          </div>
        </div>
        <div className="phone-status">✓ Registro recibido · Simulación</div>
        <div className="phone-demo">Prototipo · Próxima capacidad</div>
      </div>
    </div>
  );
}
export function HomeHero() {
  return (
    <>
      <section className="home-hero">
        <img
          className="hero-photo"
          src={construction}
          alt="Residente con equipo de protección consultando su teléfono en una obra mexicana"
          width={1920}
          height={1088}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="container-shell hero-inner">
          <div className="eyebrow hero-pill" data-hero-reveal>
            <span className="pill-dot" />
            CHECADOR ACERCA <span className="opacity-60">/</span> PRÓXIMAMENTE
          </div>
          <h1 className="hero-title" data-hero-reveal>
            El trabajo no siempre
            <br className="hidden sm:block" /> ocurre en una oficina.
            <br />
            <span>
              Tu control de asistencia
              <br className="hidden sm:block" /> tampoco debería.
            </span>
          </h1>
          <p className="hero-description" data-hero-reveal>
            Organiza las jornadas de tu equipo, conecta tus centros de trabajo y prepárate para el
            registro electrónico. Donde sea que ocurra el trabajo.
          </p>
          <div className="hero-buttons" data-hero-reveal>
            <DemoCTA />
            <Button variant="light" size="lg" asChild>
              <Link to="/checador">
                Descubrir cómo funciona <ArrowRight />
              </Link>
            </Button>
          </div>
          <p className="hero-footnote" data-hero-reveal>
            <ShieldCheck size={12} />
            Producto en desarrollo. Conoce lo que estamos construyendo.
          </p>
          <ProductPhone />
          <div className="floating-record">
            <CheckCircleIcon />
            <div>
              <strong>Un registro. Todo conectado.</strong>
              <small>Obra Norte → Panel de la empresa · Demo</small>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="hero-bottom-left">
              <span>
                <QrCode size={13} />
                QR y NFC
              </span>
              <span>
                <MapPin size={13} />
                Múltiples centros
              </span>
              <span>
                <WifiOff size={13} />
                Offline previsto
              </span>
            </div>
            <span className="hero-bottom-right">
              TECNOLOGÍA MEXICANA. TRABAJO REAL. <span className="ml-4">↓</span>
            </span>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <div className="container-shell trust-inner">
          <span className="trust-intro">PENSADO PARA TU OPERACIÓN</span>
          <span className="trust-item">
            <Building2 />
            Constructoras
          </span>
          <span className="trust-item">
            <Users />
            Restaurantes
          </span>
          <span className="trust-item">
            <Clock3 />
            Oficinas y comercios
          </span>
          <span className="trust-item">
            <Smartphone />
            Profesionales
          </span>
        </div>
      </div>
    </>
  );
}
function CheckCircleIcon() {
  return (
    <span className="phone-success m-0 shrink-0">
      <Check size={18} />
    </span>
  );
}
export function ReformSection({ full = false }: { full?: boolean }) {
  return (
    <section className="section">
      <div className="container-shell reform-grid">
        <div data-reveal>
          <span className="eyebrow reform-tag">
            <span className="pill-dot bg-primary" />
            REFORMA LABORAL 2027
          </span>
          <h2 className="section-heading">
            La jornada está cambiando.
            <br />
            Prepara tu empresa.
          </h2>
          <p className="section-lead">
            El registro electrónico de jornadas será parte de una nueva realidad laboral. Es momento
            de poner orden, no de improvisar.
          </p>
          <PageLink page="reforma-laboral" className="text-link">
            Entender la reforma <ArrowUpRight size={15} />
          </PageLink>
        </div>
        <div>
          <div className="timeline">
            <div className="timeline-line" />
            {transition.map((t) => (
              <div className="timeline-item" key={t.year}>
                <div className="timeline-year">{t.year}</div>
                <div className="timeline-hours">
                  {t.hours}
                  <small> h</small>
                </div>
                <div className="timeline-point" />
              </div>
            ))}
          </div>
          <p className="timeline-note">
            Jornada ordinaria máxima semanal, según el calendario de transición.
            <br />
            Fuente: Decreto con entrada en vigor el 1 de mayo de 2026.{" "}
            <a
              className="text-primary underline"
              href={officialSource}
              target="_blank"
              rel="noreferrer"
            >
              Consultar DOF ↗
            </a>
          </p>
          {full && (
            <p className="legal-note">
              Las disposiciones generales de la STPS tienen prevista su entrada en vigor el 1 de
              enero de 2027. Consulta su ámbito de aplicación, excepciones y normativa vigente.
              ACERCA no está certificada, autorizada ni avalada por la STPS; no garantiza
              automáticamente cumplimiento legal ni evitar multas.
              <br />
              <strong>Fuente revisada: 29 de noviembre de 2026.</strong> Información orientativa, no
              asesoría legal.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
export function Problems() {
  return (
    <section className="section section-soft">
      <div className="container-shell">
        <span className="eyebrow text-primary">DEL PAPEL A LA CLARIDAD</span>
        <h2 className="section-heading" data-reveal>
          Tu operación ya es compleja.
          <br />
          Llevar la asistencia no debería serlo.
        </h2>
        <div className="feature-grid">
          {[
            {
              icon: FileCheck2,
              title: "De listas dispersas a una jornada clara.",
              text: "Libretas y hojas de cálculo cuentan versiones distintas. La propuesta conecta los eventos de cada trabajador.",
            },
            {
              icon: MapPin,
              title: "De “¿en qué obra está?” a un mismo contexto.",
              text: "Personal que cambia de centro durante el día, sin perder la continuidad de su jornada.",
            },
            {
              icon: Clock3,
              title: "De salidas olvidadas a incidencias visibles.",
              text: "Descansos abiertos, registros pendientes y ajustes documentados, sin esconder lo importante.",
            },
          ].map((f) => (
            <div className="feature-item" key={f.title} data-reveal>
              <f.icon />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function StorySection() {
  return (
    <section className="section section-dark">
      <div className="container-shell">
        <span className="eyebrow">DE LA OBRA AL REPORTE · PRÓXIMAS CAPACIDADES</span>
        <h2 className="section-heading" data-reveal>
          Un pequeño gesto.
          <br />
          Una jornada que cuenta su historia.
        </h2>
        <p className="section-lead">
          Hasta donde no llega Internet, queremos llevar tu control de asistencia.
        </p>
        <div className="story">
          <div className="story-visual">
            <img
              src={construction}
              loading="lazy"
              width={1920}
              height={1088}
              alt="Residente en una obra usando su teléfono"
            />
            <div className="story-caption">
              <QrCode />
              <span>Placa QR → navegador vinculado → panel de la empresa</span>
            </div>
            <PageLink className="text-link" page="demostraciones">
              Explorar el recorrido interactivo <ArrowRight size={16} />
            </PageLink>
          </div>
          <div className="story-steps">
            <div className="story-progress" />
            {[
              {
                title: "Primero, personas y centros.",
                text: "La empresa organiza sus trabajadores y centros. Cada trabajador se identifica y vincula su navegador.",
                event: "Identidad preparada",
                icon: Fingerprint,
              },
              {
                title: "Un marcaje, incluso sin conexión.",
                text: "En este prototipo, el dispositivo previamente preparado y autorizado guarda una entrada local. No confirma recepción ni garantiza GPS.",
                event: "07:02 · Comprobante local pendiente",
                icon: WifiOff,
              },
              {
                title: "La conexión vuelve. La evidencia llega.",
                text: "Al recuperar conexión, los marcajes pendientes se sincronizan. Solo entonces cambia el estado a recibido por el servidor.",
                event: "Registro recibido · Simulación",
                icon: Radio,
              },
              {
                title: "Una jornada, dos perspectivas.",
                text: "Empresa y trabajador revisan eventos, descansos y versiones de ajustes. Las manifestaciones de cada parte son independientes.",
                event: "Reporte revisable · Sin validez jurídica garantizada",
                icon: FileCheck2,
              },
            ].map((s, i) => (
              <div className="story-step" key={s.title} data-step>
                <span className="story-number">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="story-event">
                  <s.icon size={14} />
                  {s.event}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function SectorsSection() {
  return (
    <section className="section">
      <div className="container-shell">
        <div className="section-top">
          <div>
            <span className="eyebrow text-primary">CADA NEGOCIO, SU REALIDAD</span>
            <h2 className="section-heading">
              Donde trabaja tu equipo,
              <br />
              queremos estar.
            </h2>
          </div>
          <PageLink className="text-link" page="soluciones">
            Conocer las soluciones <ArrowUpRight size={16} />
          </PageLink>
        </div>
        <div className="sector-grid">
          {[
            {
              page: "constructoras" as const,
              img: construction,
              label: "NUESTRO SECTOR PRIORITARIO",
              title: "Constructoras",
              text: "Varias obras. Cuadrillas que se mueven. Un control pensado para seguirles el paso.",
            },
            {
              page: "restaurantes" as const,
              img: restaurant,
              label: "OPERACIÓN Y EXPERIENCIA",
              title: "Restaurantes",
              text: "De los turnos de tu equipo al menú y la fidelización de tus clientes.",
            },
            {
              page: "oficinas-y-comercios" as const,
              img: office,
              label: "TU DÍA A DÍA, EN ORDEN",
              title: "Oficinas y comercios",
              text: "Horarios, descansos e incidencias con una administración más sencilla.",
            },
          ].map((s) => (
            <PageLink key={s.page} page={s.page} className="sector-card">
              <div className="sector-image">
                <img
                  src={s.img}
                  alt={`Trabajo real en ${s.title.toLowerCase()}`}
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
              <div className="sector-label">{s.label}</div>
              <h3>
                {s.title}
                <ArrowUpRight size={20} />
              </h3>
              <p>{s.text}</p>
            </PageLink>
          ))}
        </div>
        <p className="form-note mt-8">
          También pensamos en barberías y consultorios: conecta asistencia, agenda y atención a
          clientes. Checador está en desarrollo.
        </p>
      </div>
    </section>
  );
}
export function EcosystemSection() {
  return (
    <section className="section section-soft">
      <div className="container-shell">
        <span className="eyebrow text-primary">EL ECOSISTEMA ACERCA</span>
        <h2 className="section-heading">
          No son herramientas aisladas.
          <br />
          Es tu negocio, conectado.
        </h2>
        <p className="section-lead">
          Incorpora lo que necesitas. Cada solución forma parte de una plataforma modular que
          acompaña a tu negocio.
        </p>
        <div className="ecosystem-grid">
          <div className="ecosystem-column">
            <MapPin className="text-tech" />
            <h3>Que te encuentren.</h3>
            <p>Adquisición</p>
            <PageLink page="micrositios">
              Micrositios <ChevronRight size={13} />
            </PageLink>
            <PageLink page="fichas-de-producto">
              Fichas de producto <ChevronRight size={13} />
            </PageLink>
            <PageLink page="resenas-nfc-qr">
              Reseñas NFC y QR <ChevronRight size={13} />
            </PageLink>
            <PageLink page="smart-links">
              Smart Links <ChevronRight size={13} />
            </PageLink>
          </div>
          <div className="ecosystem-column">
            <Smartphone className="text-primary" />
            <h3>Que den el siguiente paso.</h3>
            <p>Conversión</p>
            <PageLink page="agenda">
              Agenda <ChevronRight size={13} />
            </PageLink>
            <PageLink page="menu-digital">
              Menú digital <ChevronRight size={13} />
            </PageLink>
          </div>
          <div className="ecosystem-column">
            <Users className="text-success" />
            <h3>Que regresen.</h3>
            <p>Retención</p>
            <PageLink page="fidelizacion">
              Fidelización <ChevronRight size={13} />
            </PageLink>
          </div>
          <div className="ecosystem-column">
            <Clock3 className="text-primary" />
            <h3>Que todo esté en orden.</h3>
            <p>Operación</p>
            <PageLink page="checador">
              Checador Acerca <ChevronRight size={13} />
            </PageLink>
            <span className="demo-label">EN DESARROLLO</span>
          </div>
        </div>
      </div>
    </section>
  );
}
export function PhysicalSection() {
  return (
    <section className="section">
      <div className="container-shell product-split">
        <img
          src={physical}
          loading="lazy"
          width={1200}
          height={800}
          alt="Propuesta visual de placa acrílica QR, tarjeta NFC y credencial"
        />
        <div>
          <span className="eyebrow text-primary">LO DIGITAL TAMBIÉN SE TOCA</span>
          <h2 className="section-heading">
            Un punto de contacto.
            <br />
            Muchas posibilidades.
          </h2>
          <p className="section-lead">
            Placas de asistencia, displays para mesas, tarjetas de reseñas, fidelización y
            credenciales: soportes físicos para conectar con tu plataforma.
          </p>
          <p className="form-note">
            Representación conceptual. Los códigos QR digitales y los productos físicos son
            conceptos comerciales diferentes. No se presuponen accesorios incluidos, medidas ni
            costos de fabricación.
          </p>
          <DemoCTA />
        </div>
      </div>
    </section>
  );
}
export function DashboardSection() {
  return (
    <section className="section section-soft">
      <div className="container-shell">
        <span className="eyebrow text-primary">MÁS QUE ENTRADAS Y SALIDAS</span>
        <h2 className="section-heading">
          La visión completa.
          <br />
          Sin perder los detalles.
        </h2>
        <p className="section-lead">
          Un panel previsto para ver lo que ocurrió y lo que aún necesita atención.
        </p>
        <div className="dashboard">
          <div className="dashboard-header">
            <strong>
              acerca <span className="text-primary">/ Panel de asistencia</span>
            </strong>
            <span className="demo-label">PROTOTIPO · DATOS FICTICIOS</span>
          </div>
          <div className="dashboard-content">
            <div className="dashboard-stats">
              {[
                ["Trabajadores", "48", "Personas ficticias"],
                ["Asistencias del día", "42", "6 sin entrada registrada"],
                ["Jornadas incompletas", "3", "Requieren revisión"],
                ["Obras activas", "4", "Centros de ejemplo"],
              ].map(([label, value, sub]) => (
                <div key={label}>
                  <div className="stat-label">{label}</div>
                  <div className="stat-value">{value}</div>
                  <div className="stat-sub">{sub}</div>
                </div>
              ))}
            </div>
            <div className="dashboard-body">
              <div>
                <h3 className="text-sm mb-3 font-semibold">Actividad de trabajadores</h3>
                <table className="demo-table">
                  <thead>
                    <tr>
                      <th>Trabajador</th>
                      <th>Centro</th>
                      <th>Entrada</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["024 · Daniel R.", "Obra Norte", "07:02", "En jornada"],
                      ["018 · Sofía M.", "Obra Centro", "07:10", "Descanso abierto"],
                      ["031 · Luis G.", "Obra Sur", "07:05", "Pendiente offline"],
                      ["012 · Ana P.", "Oficina", "08:00", "En jornada"],
                    ].map(([name, center, time, state]) => (
                      <tr key={name}>
                        <td>{name}</td>
                        <td>{center}</td>
                        <td>{time}</td>
                        <td>
                          <span className={`status ${state === "En jornada" ? "" : "pending"}`}>
                            {state}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <h3 className="text-sm font-semibold">Asistencia semanal · Ejemplo</h3>
                <div className="chart">
                  {["Lun", "Mar", "Mié", "Jue", "Vie"].map((d) => (
                    <div className="chart-column" key={d}>
                      <i />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
                <div className="incident-list">
                  <span>
                    Descansos abiertos <strong>2</strong>
                  </span>
                  <span>
                    Marcajes offline pendientes <strong>3</strong>
                  </span>
                  <span>
                    Posibles horas extra sin clasificar <strong>4</strong>
                  </span>
                  <span>
                    Reportes sin confirmación <strong>5</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PageLink page="demostraciones" className="text-link">
          Explorar una jornada de ejemplo <ArrowRight size={16} />
        </PageLink>
      </div>
    </section>
  );
}
export function EvidenceSection() {
  return (
    <section className="section">
      <div className="container-shell product-split">
        <div>
          <span className="eyebrow text-primary">EVIDENCIA Y TRANSPARENCIA</span>
          <h2 className="section-heading">
            Cada jornada tiene una historia.
            <br />
            Conserva su evidencia.
          </h2>
          <p className="section-lead">
            El diseño contempla marcajes originales, motivos de corrección, responsables, versiones
            y manifestaciones de conformidad o desacuerdo.
          </p>
          <PageLink page="demostraciones" className="text-link">
            Consultar un ajuste documentado <ArrowRight size={15} />
          </PageLink>
        </div>
        <div className="report-adjustment">
          <span className="demo-label">EJEMPLO · CAPACIDAD PREVISTA</span>
          <h3 className="text-xl mt-4">Jornada de Daniel · 024</h3>
          <div className="event-row mt-5">
            <span>Versión 1 · Salida original</span>
            <strong>15:00 h</strong>
          </div>
          <div className="event-row">
            <span>Versión 2 · Ajuste documentado</span>
            <strong>15:10 h</strong>
          </div>
          <p>
            Motivo y responsable conservados. El original no se elimina. Información prevista como
            exportable.
          </p>
          <p className="form-note">
            La revisión independiente de cada parte no equivale a firma electrónica avanzada ni
            garantiza valor probatorio automático.
          </p>
        </div>
      </div>
    </section>
  );
}
export function PlansSection() {
  const [period, setPeriod] = useState("Mensual");
  return (
    <section className="section section-soft">
      <div className="container-shell">
        <span className="eyebrow text-primary">CRECE A TU RITMO</span>
        <h2 className="section-heading">Un plan para tu siguiente etapa.</h2>
        <p className="section-lead">
          Modelo comercial en investigación. Sin tarifas, descuentos ni límites definitivos.
        </p>
        <div className="plan-controls" aria-label="Periodicidad propuesta">
          {["Mensual", "Anual"].map((p) => (
            <Button
              variant={period === p ? "default" : "outline"}
              onClick={() => setPeriod(p)}
              aria-pressed={period === p}
              key={p}
            >
              {p}
            </Button>
          ))}
        </div>
        <div className="plan-grid">
          {plans.map((p) => (
            <div className="plan-item" key={p.name}>
              <h3>{p.name}</h3>
              <div className="plan-price">Próximamente</div>
              <p>
                Trabajadores, centros, administradores y entidades patronales por definir.
                Modalidades, soporte y ampliaciones sujetos a configuración.
              </p>
              <Button asChild variant="outline" className="plan-cta">
                <Link to="/contacto">
                  Solicitar cotización <ArrowUpRight />
                </Link>
              </Button>
            </div>
          ))}
        </div>
        <p className="form-note mt-7">
          Periodicidad seleccionada: {period.toLowerCase()}. No modifica tarifas porque aún no están
          aprobadas. Paquetes multiservicio para restaurantes y empresas por definir; la
          contratación futura dependerá del catálogo comercial real.
        </p>
      </div>
    </section>
  );
}
export function FAQSection({ full = false }: { full?: boolean }) {
  return (
    <section className="section">
      <div className="container-shell">
        <span className="eyebrow text-primary">RESPUESTAS CLARAS</span>
        <h2 className="section-heading">Antes de dar el siguiente paso.</h2>
        <div className="faq-list">
          {(full ? faqs : faqs.slice(0, 5)).map(([q, a]) => (
            <details className="faq-item" key={q}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        {!full && (
          <PageLink page="preguntas-frecuentes" className="text-link">
            Todas las preguntas <ArrowRight size={15} />
          </PageLink>
        )}
      </div>
    </section>
  );
}
export function ClosingSection() {
  return (
    <section className="closing section-dark">
      <div className="container-shell">
        <span className="eyebrow">EL SIGUIENTE PASO DE TU NEGOCIO</span>
        <h2>
          Organiza tu equipo.
          <br />
          Conecta tu negocio.
          <br />
          <span>Acerca.</span>
        </h2>
        <p className="section-lead mt-6">
          Desde la primera interacción con tus clientes hasta el control de tus operaciones. Una
          plataforma pensada para acompañarte.
        </p>
        <div className="hero-buttons">
          <DemoCTA />
          <Button variant="light" size="lg" asChild>
            <Link to="/soluciones">
              Conocer todas las soluciones <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
