"use client";

import { useEffect, useState } from "react";
import Today from "./Today";

type Task = {
  id: string;
  task: string;
  owner: string | null;
  due: string | null;
  done: boolean;
    minutes?: number;
  important?: boolean;
};

export default function Home() {
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load saved tasks when the page opens
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
    setLoaded(true);
  }, []);

  // Save every time the tasks change
  useEffect(() => {
    if (loaded) localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, loaded]);

  async function getActions() {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/extract", {
        method: "POST",
        body: JSON.stringify({ notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      const found: Task[] = data.actions.map((a: Task) => ({
        ...a,
        id: crypto.randomUUID(),
        done: false,
      }));
      setTasks((old) => [...old, ...found]);
      setSummary(data.summary);
      setNotes("");
    } catch {
      setMessage("Could not get action items. Please try again.");
    }
    setLoading(false);
  }

  function toggle(id: string) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function remove(id: string) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

    // Get today's date after the page has loaded
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-CA")); // YYYY-MM-DD
  }, []);


  // Open tasks first, then by due date (no date goes last)
  const sorted = [...tasks].sort(
    (a, b) =>
      Number(a.done) - Number(b.done) ||
      (a.due ?? "9999").localeCompare(b.due ?? "9999")
  );

  const done = tasks.filter((t) => t.done).length;
  const overdue = tasks.filter((t) => !t.done && t.due && t.due < today).length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  // Picks the label and colour for a task's date
  function badge(t: Task) {
    if (!t.due) return { text: "No date", style: "grey" };
    if (!t.done && t.due < today) return { text: `Overdue: ${t.due}`, style: "red" };
    if (t.due === today) return { text: "Due today", style: "amber" };
    return { text: `Due ${t.due}`, style: "green" };
  }

  return (
    <main className="container">
      <header className="hero">
        <h1>Focus Today</h1>
        <p>Turn messy notes into a clear plan.</p>
        <div className="bar">
          <div style={{ width: `${progress}%` }} />
        </div>
        <p>
          {tasks.length - done} open · {overdue} overdue · {done} done
        </p>
      </header>

      <section className="card">
        <h2>Drop your notes</h2>
        <textarea
          aria-label="Your notes"
          rows={6}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Thabo will do the login page by Friday..."
        />
        <button
          className="primary"
          onClick={getActions}
          disabled={loading || !loaded || notes.trim() === ""}
        >
          {loading ? "Reading your notes..." : "Get action items"}
        </button>
        {message && <p className="error">{message}</p>}
        {summary && <p className="summary">{summary}</p>}
      </section>


      <Today
        tasks={tasks}
        today={today}
        onChange={(id, changes) =>
          setTasks((old) => old.map((t) => (t.id === id ? { ...t, ...changes } : t)))
        }
      />
      <section className="card">
        <h2>My tasks</h2>
        {tasks.length === 0 && <p>Nothing yet. Paste some notes above.</p>}
        <ul>
          {sorted.map((t) => (
            <li key={t.id} className={t.done ? "task done" : "task"}>
              <label>
                <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
                <span>{t.task}</span>
              </label>
              <div className="meta">
                <span className={`badge ${badge(t).style}`}>{badge(t).text}</span>
                <span className="badge grey">{t.owner ?? "No owner"}</span>
                <button className="delete" onClick={() => remove(t.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}