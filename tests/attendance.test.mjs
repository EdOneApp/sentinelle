import test from "node:test";
import assert from "node:assert/strict";
import {
  summary,
  normalize,
  workedMinutes,
  weekdays,
} from "../src/lib/attendance.ts";
test("présence : les retards sont inclus sans double comptage", () => {
  assert.deepEqual(
    summary([
      { status: "Présent" },
      { status: "Retard" },
      { status: "Absent" },
      { status: "Congé" },
    ]),
    { total: 4, present: 2, late: 1, absent: 1, leave: 1 },
  );
  assert.equal(normalize("OPÉRATIONS"), "operations");
});
test("durée : pause, nuit et entrées invalides", () => {
  assert.equal(workedMinutes("08:00", "17:00", 60), 480);
  assert.equal(workedMinutes("22:00", "06:00", 30), 450);
  assert.throws(() => workedMinutes("24:00", "09:00", 0));
  assert.throws(() => workedMinutes("08:00", "09:00", 61));
  assert.throws(() => workedMinutes("08:00", "09:00", 1.5));
});
test("absence pédagogique : bornes incluses, weekends et dates invalides", () => {
  assert.equal(weekdays("2026-12-01", "2026-12-03"), 3);
  assert.equal(weekdays("2026-11-27", "2026-11-30"), 2);
  assert.equal(weekdays("2026-11-28", "2026-11-29"), 0);
  assert.throws(() => weekdays("2026-02-30", "2026-03-02"));
  assert.throws(() => weekdays("2026-12-03", "2026-12-01"));
});
