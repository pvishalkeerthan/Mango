import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Session from "@/models/Session";
import { sendSummaryEmail } from "@/lib/email";

export async function POST(request) {
  try {
    await dbConnect();

    const { sessionId, summaryId, recipients, meetingTitle } =
      await request.json();

    const session = await Session.findOne({ sessionId });
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    const summary = session.summaryHistory.find(
      (item) => item._id.toString() === summaryId
    );

    if (!summary) {
      return NextResponse.json({ error: "Summary not found" }, { status: 404 });
    }

    const finalContent = summary.edited
      ? summary.editedContent
      : summary.response;

    const result = await sendSummaryEmail(
      recipients,
      finalContent,
      meetingTitle
    );

    return NextResponse.json({
      success: true,
      message: "Summary sent successfully",
      previewURL: result.previewURL, // For Ethereal Email testing
      messageId: result.messageId,
    });
  } catch (error) {
    console.error("Share error:", error);
    return NextResponse.json(
      { error: "Failed to send summary: " + error.message },
      { status: 500 }
    );
  }
}
