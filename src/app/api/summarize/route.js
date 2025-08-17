import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Session from "@/models/Session";
import { generateSummary, findCachedResponse } from "@/lib/gemini";

export async function POST(request) {
  try {
    await dbConnect();

    const { sessionId, prompt } = await request.json();

    if (!sessionId || !prompt) {
      return NextResponse.json(
        { error: "Session ID and prompt are required" },
        { status: 400 }
      );
    }

    const session = await Session.findOne({ sessionId });
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    // Check cache first
    const cachedResponse = findCachedResponse(session.summaryHistory, prompt);
    if (cachedResponse) {
      return NextResponse.json({
        success: true,
        summary: cachedResponse.response,
        cached: true,
        summaryId: cachedResponse._id,
      });
    }

    // Generate new summary with context
    const summary = await generateSummary(
      session.originalTranscript,
      prompt,
      session.summaryHistory.slice(-3) // Last 3 interactions for context
    );

    // Save to history
    const newSummary = {
      prompt,
      response: summary,
      timestamp: new Date(),
    };

    session.summaryHistory.push(newSummary);
    await session.save();

    return NextResponse.json({
      success: true,
      summary,
      cached: false,
      summaryId: session.summaryHistory[session.summaryHistory.length - 1]._id,
    });
  } catch (error) {
    console.error("Summarize error:", error);
    return NextResponse.json(
      { error: "Failed to generate summary" },
      { status: 500 }
    );
  }
}
