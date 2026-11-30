import { useReducer, useState } from "react";
import {
  Check,
  CheckCircle2,
  Coffee,
  LogIn,
  LogOut,
  RefreshCw,
  Settings2,
  Wifi,
  WifiOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { attendanceReducer, initialAttendance } from "@/data/simulation";
export function AttendanceDemo() {
  const [s, dispatch] = useReducer(attendanceReducer, initialAttendance);
  const [exitConfirm, setExitConfirm] = useState(false);
  const pending = s.events.filter((e) => !e.confirmed).length;
  const labels = {
    entrada: "Entrada registrada",
    "descanso-inicio": "Inicio de descanso",
    "descanso-fin": "Fin de descanso",
    salida: "Salida anticipada",
  };
  return (
    <div>
      <div className="demo-label inline-flex">
        SIMULACIÓN · PRÓXIMAS CAPACIDADES · DATOS FICTICIOS
      </div>
      <div className="simulator">
        <div className="sim-control">
          <span className="eyebrow">OBRA NORTE · EMPLEADO 024</span>
          <h3>Hola, Daniel.</h3>
          <p className="text-sm text-muted-foreground">
            {s.phase === "idle"
              ? "Tu jornada aún no comienza."
              : s.phase === "break"
                ? "Descanso abierto."
                : s.phase === "finished"
                  ? "Jornada finalizada."
                  : "Tu jornada está en curso."}
          </p>
          <div className="sim-time">
            {s.events.at(-1)?.time ?? "07:02"} <small className="text-base">h</small>
          </div>
          <div className="sim-buttons">
            <Button onClick={() => dispatch({ type: "entry" })} disabled={s.phase !== "idle"}>
              <LogIn />
              Simular entrada
            </Button>
            <Button
              variant="outline"
              onClick={() => dispatch({ type: s.phase === "break" ? "break-end" : "break-start" })}
              disabled={s.phase !== "working" && s.phase !== "break"}
            >
              <Coffee />
              {s.phase === "break" ? "Finalizar descanso" : "Iniciar descanso"}
            </Button>
            <Button
              variant="outline"
              disabled={s.phase !== "working"}
              onClick={() => setExitConfirm(true)}
            >
              <LogOut />
              Simular salida anticipada
            </Button>
          </div>
          {exitConfirm && (
            <div className="sim-warning mt-4" role="alert">
              La salida de las 15:00 es anticipada en este ejemplo. ¿Confirmas el registro?
              <div className="flex gap-2 mt-3">
                <Button
                  size="sm"
                  onClick={() => {
                    dispatch({ type: "exit" });
                    setExitConfirm(false);
                  }}
                >
                  Confirmar salida
                </Button>
                <Button size="sm" variant="outline" onClick={() => setExitConfirm(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          )}
          <div className="sim-connectivity">
            <span className="flex items-center gap-2">
              {s.offline ? <WifiOff size={16} /> : <Wifi size={16} />}{" "}
              {s.offline ? "Sin conexión simulada" : "Conexión simulada"}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => dispatch({ type: "toggle-offline" })}
            >
              {s.offline ? "Recuperar conexión" : "Simular offline"}
            </Button>
          </div>
          {s.offline && (
            <p className="sim-warning">
              Capacidad prevista. Dispositivo preparado y autorizado en este ejemplo. El comprobante
              local no confirma recepción en el servidor.
            </p>
          )}
          {pending > 0 && (
            <div className="mt-3">
              <p className="sim-warning">{pending} marcaje(s) pendiente(s) de sincronizar.</p>
              <Button
                className="mt-3"
                variant="outline"
                disabled={s.offline}
                onClick={() => dispatch({ type: "sync" })}
              >
                <RefreshCw />
                Sincronizar registros
              </Button>
            </div>
          )}
          <details className="mt-5">
            <summary className="text-xs cursor-pointer flex items-center gap-2">
              <Settings2 size={14} />
              Configuración avanzada
            </summary>
            <p className="form-note">
              Navegador previamente vinculado. Geolocalización configurable prevista; esta
              simulación no solicita ubicación ni garantiza GPS.
            </p>
          </details>
          <Button
            variant="link"
            className="mt-3"
            onClick={() => {
              dispatch({ type: "reset" });
              setExitConfirm(false);
            }}
          >
            <RefreshCw />
            Reiniciar simulación
          </Button>
        </div>
        <div aria-live="polite">
          <h3 className="text-xl font-semibold">La historia de tu jornada</h3>
          <p className="form-note">29 de noviembre de 2026 · Persona y registros ficticios</p>
          <div className="event-log">
            {s.events.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8">Sin marcajes todavía.</p>
            ) : (
              s.events.map((e, i) => (
                <div className="event-row" key={i}>
                  <div>
                    {labels[e.kind]}
                    <small>Obra Norte · Registro original conservado</small>
                  </div>
                  <div className="text-right">
                    {e.time} h
                    <small>
                      <span className={`status ${e.confirmed ? "" : "pending"}`}>
                        {e.confirmed ? "Recibido · Simulación" : "Comprobante local"}
                      </span>
                    </small>
                  </div>
                </div>
              ))
            )}
          </div>
          {s.phase === "finished" && (
            <>
              <h3 className="text-lg font-semibold">Reporte · Versión {s.adjusted ? "2" : "1"}</h3>
              <p className="form-note">
                Posibles horas extraordinarias pendientes de clasificación: no se calculan en este
                prototipo.
              </p>
              <Button
                variant="outline"
                disabled={s.adjusted}
                onClick={() => dispatch({ type: "adjust" })}
              >
                Consultar ajuste documentado
              </Button>
              {s.adjusted && (
                <div className="report-adjustment mt-4">
                  <strong>Nueva versión · Original conservado</strong>
                  <br />
                  Salida original: 15:00 → Ajuste propuesto: 15:10.
                  <br />
                  Motivo: el residente documentó el cierre de actividad.
                  <br />
                  Responsable: Ana, administradora ficticia. Historial de la versión 1 preservado.
                </div>
              )}
              <div className="confirm-grid">
                <div>
                  <p>Manifestación del empleador</p>
                  <Button
                    variant="outline"
                    disabled={pending > 0 || s.employer}
                    onClick={() => dispatch({ type: "confirm-employer" })}
                  >
                    {s.employer ? <Check /> : null}
                    {s.employer ? "Empleador confirmó" : "Confirmar como empleador"}
                  </Button>
                </div>
                <div>
                  <p>Manifestación del trabajador</p>
                  <Button
                    variant="outline"
                    disabled={pending > 0 || s.employee}
                    onClick={() => dispatch({ type: "confirm-employee" })}
                  >
                    {s.employee ? <Check /> : null}
                    {s.employee ? "Trabajador confirmó" : "Confirmar como trabajador"}
                  </Button>
                </div>
              </div>
              {s.employee && s.employer && (
                <p className="status mt-5">
                  <CheckCircle2 size={13} />
                  Ambas partes confirmaron esta versión · Simulación
                </p>
              )}
              <p className="form-note">
                Confirmaciones independientes. No son firma electrónica avanzada ni documentos con
                valor jurídico garantizado.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
export function InterestForm() {
  const [done, setDone] = useState(false);
  if (done)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 className="mb-4" />
        <h3 className="text-xl">Demostración completada.</h3>
        <p className="mt-3 text-sm">
          La validación funcionó. No se envió ni almacenó tu información y no se solicitó una cita
          real.
        </p>
        <Button variant="outline" className="mt-5" onClick={() => setDone(false)}>
          Volver al formulario
        </Button>
      </div>
    );
  return (
    <form
      className="interest-form"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <div className="form-grid">
        <label>
          Nombre
          <input name="name" autoComplete="name" required minLength={2} />
        </label>
        <label>
          Correo de trabajo
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Empresa
          <input name="company" autoComplete="organization" required minLength={2} />
        </label>
        <label>
          Sector
          <select name="sector" required defaultValue="">
            <option value="" disabled>
              Selecciona tu sector
            </option>
            <option>Construcción</option>
            <option>Restaurantes</option>
            <option>Oficinas y comercios</option>
            <option>Barberías y consultorios</option>
            <option>Otro</option>
          </select>
        </label>
        <label className="form-full">
          ¿Qué necesitas organizar? <span className="text-muted-foreground">Opcional</span>
          <textarea name="message" rows={3} />
        </label>
      </div>
      <p className="form-note">
        Formulario de demostración. Los datos no se envían a un servidor ni se guardan. Checador
        está en desarrollo; esta acción no contrata un servicio.
      </p>
      <Button type="submit" size="lg">
        Simular solicitud <CheckCircle2 />
      </Button>
    </form>
  );
}
export function SolutionDemo({ kind }: { kind: string }) {
  const [tab, setTab] = useState("Principales");
  const [selected, setSelected] = useState("");
  const [visits, setVisits] = useState(3);
  if (kind === "loyalty")
    return (
      <div className="solution-demo">
        <span className="demo-label">DEMOSTRACIÓN · CLIENTE FICTICIO</span>
        <h3>Una visita más cerca.</h3>
        <div className="flex gap-3 my-6">
          {Array.from({ length: 6 }, (_, i) => (
            <span className={i < visits ? "status" : "status pending"} key={i}>
              <Check size={20} />
            </span>
          ))}
        </div>
        <p className="form-note">
          {visits} de 6 visitas simuladas. Recompensa de ejemplo, no programa comercial aprobado.
        </p>
        <Button disabled={visits >= 6} onClick={() => setVisits(visits + 1)}>
          Simular visita
        </Button>
        <Button variant="link" onClick={() => setVisits(3)}>
          Reiniciar
        </Button>
        {visits === 6 && <p className="mt-4 text-success">Recompensa de demostración alcanzada.</p>}
      </div>
    );
  if (kind === "agenda")
    return (
      <div className="solution-demo">
        <span className="demo-label">AGENDA DE DEMOSTRACIÓN</span>
        <h3>Elige tu próximo espacio.</h3>
        <p className="form-note">Consulta de ejemplo · 30 de noviembre · Sin reserva real</p>
        <div className="solution-tabs">
          {["09:00", "10:30", "12:00", "16:00"].map((t) => (
            <Button
              variant={selected === t ? "default" : "outline"}
              key={t}
              onClick={() => setSelected(t)}
            >
              {t}
            </Button>
          ))}
        </div>
        {selected && (
          <p className="status">Horario {selected} seleccionado · No se ha enviado una reserva.</p>
        )}
      </div>
    );
  if (kind === "menu")
    return (
      <div className="solution-demo">
        <span className="demo-label">MENÚ DE DEMOSTRACIÓN · RESTAURANTE FICTICIO</span>
        <h3>La mesa de hoy.</h3>
        <div className="solution-tabs">
          {["Principales", "Bebidas", "Postres"].map((t) => (
            <Button key={t} variant={tab === t ? "default" : "outline"} onClick={() => setTab(t)}>
              {t}
            </Button>
          ))}
        </div>
        {(tab === "Principales"
          ? ["Enchiladas verdes", "Tacos de hongos", "Ensalada de temporada"]
          : tab === "Bebidas"
            ? ["Agua de jamaica", "Café de olla"]
            : ["Flan de vainilla", "Pastel de chocolate"]
        ).map((x) => (
          <div className="solution-row" key={x}>
            {x}
            <span className="text-xs text-muted-foreground">Platillo de ejemplo</span>
          </div>
        ))}
      </div>
    );
  return (
    <div className="solution-demo">
      <span className="demo-label">VISTA DE EJEMPLO · NEGOCIO FICTICIO</span>
      <h3>Estudio Norte</h3>
      <p className="form-note">Un punto de encuentro para tu negocio y tus clientes.</p>
      {["Conocer nuestros servicios", "Consultar disponibilidad", "Compartir mi experiencia"].map(
        (x) => (
          <div className="solution-row" key={x}>
            {x}
            <Button size="icon" variant="ghost" aria-label={x} onClick={() => setSelected(x)}>
              <LogIn />
            </Button>
          </div>
        ),
      )}
      {selected && (
        <p role="status" className="status mt-4">
          {selected} · Destino de demostración, sin envío externo.
        </p>
      )}
    </div>
  );
}
