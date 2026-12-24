# Focus Today
An AI organiser that turns messy notes into a summary and action items.
I built it for juggling a group app project with my modules.

## How to run it
You need Node.js 20.9 or newer and a free Gemini API key.

1. Clone the repository and open the folder.
2. Run `npm install`
3. Create a file called `.env.local` containing `GEMINI_API_KEY=your-key`
4. Run `npm run dev` and open http://localhost:3000

On Windows, if PowerShell blocks scripts, use `npm.cmd` instead of `npm`.

## What works
- Paste notes and get a summary and action items.
- Owners and due dates are filled in where the notes give them.
- A second AI model is tried if the first one fails.

## Decisions
- Next.js with TypeScript: one project for the screen and the server.
- The API key stays on the server and out of GitHub.
- The AI is told not to guess missing owners or dates.

## How I used AI
Claude guided the setup and wrote much of the code. Gemini reads the notes.
I tested the output with the three sets of notes in `samples/`.

## Where the AI got it wrong
My notes said "submit on Sunday", and it wrote "Submit assignment".
I changed the prompt to stop it inventing details. I retested, and it no
longer added "assignment".

## What does not work yet
- Tasks are not saved, ticked off or ranked, and there is no "Today" view.
- Results show as raw data.
- "database?? someone must sort it out" lost the word "database".
- "I think" and "maybe" are shown as certain.
- The writer is labelled "me", "I" or no owner.
- "by friday", written on a Friday, was read as the same day.

## With more time
- Show when the AI is unsure about a date or a task.
- Let me correct tasks before saving them.
- Label my own tasks the same way every time.