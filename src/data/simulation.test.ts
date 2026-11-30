import { describe, expect, it } from "vitest";
import { attendanceReducer as reduce, initialAttendance as initial } from "./simulation";
import { plans, transition } from "./site";
describe("Reglas de la propuesta ACERCA", () => {
  it("mantiene el calendario de jornada ordinaria máxima semanal", () => {
    expect(transition).toEqual([
      { year: 2026, hours: 48 },
      { year: 2027, hours: 46 },
      { year: 2028, hours: 44 },
      { year: 2029, hours: 42 },
      { year: 2030, hours: 40 },
    ]);
  });
  it("no inventa precios ni límites aprobados", () => {
    expect(plans.map((p) => p.name)).toEqual([
      "Cuadrilla",
      "Obra",
      "Constructora",
      "Profesional",
      "Corporativo",
    ]);
    for (const p of plans) {
      expect(p.price).toBeNull();
      expect(p.workers).toBeNull();
      expect(p.centers).toBeNull();
      expect(p.admins).toBeNull();
      expect(p.entities).toBeNull();
    }
  });
  it("offline guarda un comprobante local sin confirmar recepción", () => {
    const s = reduce(reduce(initial, { type: "toggle-offline" }), { type: "entry" });
    expect(s.events[0]).toEqual({ kind: "entrada", time: "07:02", confirmed: false });
  });
  it("no sincroniza sin conexión y confirma después de recuperarla", () => {
    const s = reduce(reduce(initial, { type: "toggle-offline" }), { type: "entry" });
    expect(reduce(s, { type: "sync" }).events[0]?.confirmed).toBe(false);
    expect(
      reduce(reduce(s, { type: "toggle-offline" }), { type: "sync" }).events[0]?.confirmed,
    ).toBe(true);
  });
  it("registra por separado inicio y fin de descanso", () => {
    const s = reduce(reduce(reduce(initial, { type: "entry" }), { type: "break-start" }), {
      type: "break-end",
    });
    expect(s.phase).toBe("working");
    expect(s.events.map((e) => e.kind)).toEqual(["entrada", "descanso-inicio", "descanso-fin"]);
  });
  it("conserva los originales al mostrar una nueva versión", () => {
    const s = reduce(reduce(initial, { type: "entry" }), { type: "exit" });
    const next = reduce(s, { type: "adjust" });
    expect(next.adjusted).toBe(true);
    expect(next.events).toEqual(s.events);
  });
  it("mantiene independientes las manifestaciones de las dos partes", () => {
    const s = reduce(reduce(initial, { type: "entry" }), { type: "exit" });
    const employer = reduce(s, { type: "confirm-employer" });
    expect(employer.employer).toBe(true);
    expect(employer.employee).toBe(false);
    expect(reduce(employer, { type: "confirm-employee" }).employee).toBe(true);
  });
  it("un ajuste reinicia las confirmaciones de la versión anterior", () => {
    const s = reduce(
      reduce(reduce(reduce(initial, { type: "entry" }), { type: "exit" }), {
        type: "confirm-employer",
      }),
      { type: "confirm-employee" },
    );
    expect(reduce(s, { type: "adjust" })).toMatchObject({
      employer: false,
      employee: false,
      adjusted: true,
    });
  });
  it("un reporte pendiente offline no se puede confirmar", () => {
    const s = reduce(reduce(reduce(initial, { type: "toggle-offline" }), { type: "entry" }), {
      type: "exit",
    });
    expect(reduce(s, { type: "confirm-employer" }).employer).toBe(false);
    expect(reduce(s, { type: "confirm-employee" }).employee).toBe(false);
  });
});
