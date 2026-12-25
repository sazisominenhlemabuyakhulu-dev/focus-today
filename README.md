# Focus Today
An AI organiser that turns messy notes into tasks and plans my day.
I built it for juggling a group app project with my modules.

## How to run it
You need Node.js 20.9 or newer and a free Gemini API key from Google AI Studio.

1. Clone the repository and open the folder.
2. Run `npm install`
3. Create `.env.local` containing `GEMINI_API_KEY=your-key`
4. Run `npm run dev` and open http://localhost:3000

On Windows, if PowerShell blocks scripts, use `npm.cmd`.

## What it does
- Turns notes into a summary and action items with owners and due dates.
- Keeps tasks from all notes in one list that I can tick off or delete.
- Shows what is overdue, due today and done.
- Today's plan picks my tasks that fit the hours I have. I can star important ones.

## Decisions
- Code, not AI, ranks the plan: overdue and due today first, then starred, then by date.
- The AI estimates minutes, and I can correct them.
- Tasks with no owner count as mine, so they are not forgotten.
- Tasks are saved in browser localStorage, which is simple and needs no database.
- The API key stays on the server. A second model is tried if one fails.

## How I used AI
- In the app: Gemini returns a summary, tasks, owners, dates and time estimates.
- While building: Claude guided the setup and wrote most of the code.
- Checking: I compared results with my notes, tested a fresh copy and
  reported errors to fix.

## Where the AI got it wrong
Code from Claude used `new Date()` while the page was rendering, which
Next.js blocked. I read the error and moved it into `useEffect`.
In an earlier test, Gemini also turned "submit on Sunday" into "Submit
assignment". I changed the prompt and retested.

## What does not work yet
- "by friday" is read differently between runs.
- "I think" and "maybe" are shown as certain.
- My name is fixed in the code, so other users' names are not treated as "me".
- Tasks stay in one browser only.
- Pasting the same notes twice creates duplicate tasks.
- The summary disappears when the page is refreshed.

## With more time
- Let me edit task names, owners and dates.
- Add a setting for the user's name.
- Flag uncertain tasks and remove duplicates.