import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Session from "@/models/Session";
import { nanoid } from "nanoid";

export async function POST(request) {
  try {
    await dbConnect();

    const { transcript } = await request.json();

    if (!transcript || transcript.trim().length === 0) {
      return NextResponse.json(
        { error: "Transcript is required" },
        { status: 400 }
      );
    }

    const sessionId = nanoid();

    const session = new Session({
      sessionId,
      originalTranscript: transcript.trim(),
      summaryHistory: [],
    });

    await session.save();

    return NextResponse.json({
      success: true,
      sessionId,
      message: "Transcript uploaded successfully",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload transcript" },
      { status: 500 }
    );
  }
}
