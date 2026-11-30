import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-acerca.png.asset.json";
import { navigation, pages, type PageKey } from "@/data/site";
export function PageLink({
  page,
  children,
  className,
  onClick,
}: {
  page: PageKey;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link to={`/${page}`} className={className} onClick={onClick}>
      {children ?? pages[page].title}
    </Link>
  );
}
export function DemoCTA({ light = false }: { light?: boolean }) {
  return (
    <Button variant={light ? "light" : "hero"} size="lg" asChild>
      <Link to="/contacto">
        Solicitar demostración <ArrowUpRight />
      </Link>
    </Button>
  );
}
export function SiteHeader() {
  const [mobile, setMobile] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setMobile(false);
    document.querySelectorAll<HTMLDetailsElement>(".nav-dropdown").forEach((d) => (d.open = false));
  }, [location.pathname]);
  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Link to="/" aria-label="ACERCA, inicio">
          <img
            src={logo.url}
            width={679}
            height={202}
            className="brand-logo"
            alt="ACERCA — Acerca tu negocio a tus clientes"
          />
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <PageLink page="checador">Checador Acerca</PageLink>
          {navigation.slice(0, 2).map((group) => (
            <details className="nav-dropdown" key={group.label}>
              <summary>
                {group.label}
                <ChevronDown size={12} />
              </summary>
              <div className="nav-panel">
                {group.items.map((key) => (
                  <PageLink key={key} page={key} />
                ))}
              </div>
            </details>
          ))}
          <PageLink page="planes">Planes</PageLink>
          <details className="nav-dropdown">
            <summary>
              Recursos
              <ChevronDown size={12} />
            </summary>
            <div className="nav-panel">
              {navigation[2]?.items.map((key) => (
                <PageLink key={key} page={key} />
              ))}
            </div>
          </details>
        </nav>
        <div className="header-actions">
          <PageLink page="demostraciones" className="client-link">
            Acceso a clientes <ArrowUpRight size={11} className="inline" />
          </PageLink>
          <Button asChild variant="hero">
            <Link to="/contacto">
              Solicitar demostración <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-trigger"
          aria-label={mobile ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </Button>
      </div>
      {mobile && (
        <nav className="mobile-menu" aria-label="Navegación móvil">
          <PageLink page="checador" />
          {navigation.map((g) => (
            <div key={g.label}>
              <h3>{g.label}</h3>
              {g.items.map((key) => (
                <PageLink key={key} page={key} />
              ))}
            </div>
          ))}
          <PageLink page="planes" />
          <DemoCTA />
        </nav>
      )}
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell">
        <div className="footer-grid">
          <div>
            <Link to="/">
              <img src={logo.url} width={679} height={202} className="brand-logo" alt="ACERCA" />
            </Link>
            <p>Tecnología que conecta negocios, personas y espacios.</p>
            <p>
              Hecho para el trabajo real.
              <br />
              Hecho en México.
            </p>
          </div>
          <div>
            <h3>CHECADOR ACERCA</h3>
            <PageLink page="checador" />
            <PageLink page="constructoras" />
            <PageLink page="restaurantes" />
            <PageLink page="oficinas-y-comercios" />
            <PageLink page="demostraciones" />
          </div>
          <div>
            <h3>LA PLATAFORMA</h3>
            <PageLink page="soluciones" />
            <PageLink page="menu-digital" />
            <PageLink page="fidelizacion" />
            <PageLink page="agenda" />
            <PageLink page="planes" />
          </div>
          <div>
            <h3>ACERCA DE NOSOTROS</h3>
            <PageLink page="nosotros" />
            <PageLink page="contacto" />
            <PageLink page="reforma-laboral" />
            <PageLink page="preguntas-frecuentes" />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ACERCA. Una plataforma, muchas posibilidades.</span>
          <span>Propuesta frontend · Datos ficticios · Checador en desarrollo</span>
        </div>
      </div>
    </footer>
  );
}
