"use client";

import { useState } from "react";

type PlanTask = {
  id: string;
  task: string;
  owner: string | null;
  due: string | null;
  done: boolean;
  minutes?: number;
  important?: boolean;
};

type Props = {
  tasks: PlanTask[];
  today: string;
  onChange: (id: string, changes: { minutes?: number; important?: boolean }) => void;
};

// Owners that mean "me". No owner counts too.
const me = ["me", "i", "minenhle"];

export default function Today({ tasks, today, onChange }: Props) {
  const [hours, setHours] = useState(2);

  // Lower number means more urgent
  const rank = (t: PlanTask) =>
    t.due && t.due <= today ? 0 : t.important ? 1 : 2;

  const mine = tasks
    .filter((t) => !t.done && (!t.owner || me.includes(t.owner.toLowerCase())))
    .sort(
      (a, b) =>
        rank(a) - rank(b) || (a.due ?? "9999").localeCompare(b.due ?? "9999")
    );

  // Add tasks in order while they still fit
  let left = hours * 60;
  const planned = new Set<string>();
  for (const t of mine) {
    const minutes = t.minutes ?? 30;
    if (minutes <= left) {
      planned.add(t.id);
      left -= minutes;
    }
  }

  function reason(t: PlanTask) {
    if (t.due && t.due < today) return "Overdue";
    if (t.due === today) return "Due today";
    if (t.important) return "You starred it";
    return t.due ? `Due ${t.due}` : "No date, fits your time";
  }

  return (
    <section className="card">
      <h2>Today’s plan</h2>
      <label>
        Hours I have:{" "}
        <input type="number" min={0} max={16} step={0.5} value={hours}
          onChange={(e) => setHours(Number(e.target.value))} />
      </label>
      <ul>
        {mine.map((t) => (
          <li key={t.id} className={planned.has(t.id) ? "task" : "task done"}>
            <strong>{t.task}</strong>
            <div className="meta">
              <span className={`badge ${planned.has(t.id) ? "green" : "grey"}`}>
                {planned.has(t.id) ? reason(t) : "Later"}
              </span>
              <input type="number" min={5} step={5} aria-label="Minutes"
                value={t.minutes ?? 30}
                onChange={(e) => onChange(t.id, { minutes: Number(e.target.value) })} />
              min
              <button onClick={() => onChange(t.id, { important: !t.important })}>
                {t.important ? "★ Important" : "☆ Star"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}