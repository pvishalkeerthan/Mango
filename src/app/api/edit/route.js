import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Session from "@/models/Session";

export async function PUT(request) {
  try {
    await dbConnect();

    const { sessionId, summaryId, editedContent } = await request.json();

    const session = await Session.findOne({ sessionId });
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    const summaryIndex = session.summaryHistory.findIndex(
      (item) => item._id.toString() === summaryId
    );

    if (summaryIndex === -1) {
      return NextResponse.json({ error: "Summary not found" }, { status: 404 });
    }

    session.summaryHistory[summaryIndex].edited = true;
    session.summaryHistory[summaryIndex].editedContent = editedContent;

    await session.save();

    return NextResponse.json({
      success: true,
      message: "Summary updated successfully",
    });
  } catch (error) {
    console.error("Edit error:", error);
    return NextResponse.json(
      { error: "Failed to update summary" },
      { status: 500 }
    );
  }
}
