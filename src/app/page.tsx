"use client";

import { useState } from "react";

export default function Home() {
  // What is typed in the box
  const [notes, setNotes] = useState("");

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
      <button disabled={notes.trim() === ""}>Get action items</button>
    </main>
  );
}