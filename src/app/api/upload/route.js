import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Session from "@/models/Session";
import { nanoid } from "nanoid";

export async function POST(request) {
  try {
    // Check if MongoDB URI is configured
    if (!process.env.MONGODB_URI) {
      console.error("MONGODB_URI environment variable is not set");
      return NextResponse.json(
        { error: "Database configuration error" },
        { status: 500 }
      );
    }

    // Connect to database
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

    console.log(`Session created successfully with ID: ${sessionId}`);

    return NextResponse.json({
      success: true,
      sessionId,
      message: "Transcript uploaded successfully",
    });
  } catch (error) {
    console.error("Upload error:", error);

    // Provide more specific error messages
    if (error.name === "MongoNetworkError") {
      return NextResponse.json(
        {
          error:
            "Database connection failed. Please check your MongoDB configuration.",
        },
        { status: 500 }
      );
    }

    if (error.name === "ValidationError") {
      return NextResponse.json(
        { error: "Invalid data format" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to upload transcript. Please try again." },
      { status: 500 }
    );
  }
}
