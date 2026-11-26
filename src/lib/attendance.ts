export function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
export function summary(rows: { status: string }[]) {
  return {
    total: rows.length,
    present: rows.filter((r) => ["Présent", "Retard"].includes(r.status))
      .length,
    late: rows.filter((r) => r.status === "Retard").length,
    absent: rows.filter((r) => r.status === "Absent").length,
    leave: rows.filter((r) => r.status === "Congé").length,
  };
}
export function workedMinutes(start: string, end: string, pause: number) {
  const time = (s: string) => {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(s))
      throw new Error("Horaire invalide");
    const [h, m] = s.split(":").map(Number);
    return h * 60 + m;
  };
  let duration = time(end) - time(start);
  if (duration < 0) duration += 1440;
  if (!Number.isInteger(pause) || pause < 0 || pause > duration)
    throw new Error("Pause invalide");
  return duration - pause;
}
export function weekdays(start: string, end: string) {
  const parse = (s: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error("Date invalide");
    const d = new Date(s + "T12:00:00Z");
    if (!Number.isFinite(d.getTime()) || d.toISOString().slice(0, 10) !== s)
      throw new Error("Date invalide");
    return d;
  };
  const a = parse(start),
    b = parse(end);
  if (b < a || (+b - +a) / 86400000 > 366) throw new Error("Période invalide");
  let n = 0;
  for (let d = +a; d <= +b; d += 86400000) {
    const day = new Date(d).getUTCDay();
    if (day !== 0 && day !== 6) n++;
  }
  return n;
}
