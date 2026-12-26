import { NextResponse, type NextRequest } from "next/server";
import { answerPortfolioQuestion } from "@/lib/assistant";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const query = typeof body?.query === "string" ? body.query.slice(0, 500) : "";
    const lastTopic = typeof body?.lastTopic === "string" ? body.lastTopic : null;

    // External LLM enhancement is strictly disabled by default unless owner opts in.
    // Core portfolio uses the deterministic grounded assistant with zero API keys.
    const llmEnabled =
      process.env.ENABLE_LLM_ASSISTANT === "true" &&
      Boolean(process.env.GROQ_API_KEY) &&
      Boolean(process.env.GROQ_MODEL);

    const localReply = answerPortfolioQuestion(query, { lastTopic });

    return NextResponse.json({
      mode: llmEnabled ? "grounded-fallback" : "grounded-local",
      ...localReply,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }
}
