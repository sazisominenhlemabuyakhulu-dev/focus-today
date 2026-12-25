# AI log

# How AI helped
- Claude guided the setup and wrote much of the code.
- Gemini reads my notes and returns a summary and action items.

# Problems and fixes
- npm was not recognised in the VS Code terminal. Likely cause: VS Code was opened before Node.js was installed.
- The AI model returned a 503 (high demand). Added a second model as a fallback.

# AI mistakes
- "submit on Sunday" became "Submit assignment". I changed the prompt and retested, and "assignment" was no longer added.
- "database?? someone must sort it out" lost the word "database". Not fixed yet.
- AI mistake: Claude's CSS for tick boxes also shrank the minutes boxes so the numbers were hidden. I found it while testing a fresh copy and limited the style to checkboxes.

# Limitations seen in testing
- "I think" and "maybe" are shown as certain.
- My own tasks are labelled "me", "I" or no owner.
- "by friday", written on a Friday, was read as the same day.

