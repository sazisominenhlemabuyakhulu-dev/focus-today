import { GoogleGenAI } from "@google/genai";

// Tried in order: if the first one fails, use the next
const models = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];

// null means the notes did not say
const text = { type: "string" };
const optional = { type: ["string", "null"] };

const schema = {
  type: "object",
  properties: {
    summary: text,
    actions: {
      type: "array",
      items: {
        type: "object",
               properties: { task: text, owner: optional, due: optional, minutes: { type: "integer" } },
        required: ["task", "owner", "due", "minutes"],
      },
    },
  },
  required: ["summary", "actions"],
};

export async function POST(request: Request) {
  const { notes } = await request.json();
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const today = new Date().toDateString();

  const prompt = `Today is ${today}. Summarise these notes briefly and list the action items.
Use null for owner or due date if the notes do not give one. Do not guess.
Use only information that is in the notes. Never invent what a task is about.
If a task is unclear, keep the writer's words and add "(unclear)".
Write due dates as YYYY-MM-DD.
For minutes, estimate how long each task will take.

Notes:
${notes}`;

  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: { responseMimeType: "application/json", responseJsonSchema: schema },
      });
      return Response.json(JSON.parse(response.text ?? ""));
    } catch (error) {
      console.error(`${model} failed:`, error);
    }
  }

  return Response.json(
    { error: "The AI is busy. Please try again in a minute." },
    { status: 503 }
  );
}