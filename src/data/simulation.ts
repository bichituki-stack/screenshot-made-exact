export type EventKind = "entrada" | "descanso-inicio" | "descanso-fin" | "salida";
export type AttendanceState = {
  phase: "idle" | "working" | "break" | "finished";
  events: { kind: EventKind; time: string; confirmed: boolean }[];
  offline: boolean;
  employer: boolean;
  employee: boolean;
  adjusted: boolean;
};
export const initialAttendance: AttendanceState = {
  phase: "idle",
  events: [],
  offline: false,
  employer: false,
  employee: false,
  adjusted: false,
};
export type AttendanceAction = {
  type:
    | "entry"
    | "break-start"
    | "break-end"
    | "exit"
    | "toggle-offline"
    | "sync"
    | "adjust"
    | "confirm-employer"
    | "confirm-employee"
    | "reset";
};
export function attendanceReducer(s: AttendanceState, a: AttendanceAction): AttendanceState {
  const add = (
    kind: EventKind,
    time: string,
    phase: AttendanceState["phase"],
  ): AttendanceState => ({
    ...s,
    phase,
    events: [...s.events, { kind, time, confirmed: !s.offline }],
  });
  switch (a.type) {
    case "entry":
      return s.phase === "idle" ? add("entrada", "07:02", "working") : s;
    case "break-start":
      return s.phase === "working" ? add("descanso-inicio", "12:00", "break") : s;
    case "break-end":
      return s.phase === "break" ? add("descanso-fin", "12:30", "working") : s;
    case "exit":
      return s.phase === "working" ? add("salida", "15:00", "finished") : s;
    case "toggle-offline":
      return { ...s, offline: !s.offline };
    case "sync":
      return s.offline ? s : { ...s, events: s.events.map((e) => ({ ...e, confirmed: true })) };
    case "adjust":
      return s.phase === "finished"
        ? { ...s, adjusted: true, employee: false, employer: false }
        : s;
    case "confirm-employer":
      return s.phase === "finished" && s.events.every((e) => e.confirmed)
        ? { ...s, employer: true }
        : s;
    case "confirm-employee":
      return s.phase === "finished" && s.events.every((e) => e.confirmed)
        ? { ...s, employee: true }
        : s;
    case "reset":
      return { ...initialAttendance, events: [] };
  }
}
