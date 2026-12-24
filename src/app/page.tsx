"use client";

import { useState } from "react";

export default function Home() {
  // What is typed in the box
  const [notes, setNotes] = useState("");
  // What comes back from the AI
  const [result, setResult] = useState("");
  // True while we wait for an answer
  const [loading, setLoading] = useState(false);

  async function getActions() {
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      setResult(JSON.stringify(await res.json(), null, 2));
    } catch {
      setResult("Something went wrong. Is the app still running?");
    }

    setLoading(false);
  }

  return (
    <main className="container">
      <h1>Focus Today</h1>
      <p>Paste your messy notes and turn them into tasks.</p>

      <textarea
        aria-label="Your notes"
        rows={12}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="e.g. Group meeting: Thabo will do the login page by Friday..."
      />

      <p>{notes.length} characters</p>
      <button onClick={getActions} disabled={loading || notes.trim() === ""}>
        {loading ? "Working..." : "Get action items"}
      </button>

      <pre style={{ whiteSpace: "pre-wrap" }}>{result}</pre>
    </main>
  );
}