import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";

export async function GET() {
  try {
    // Check environment variables
    const envCheck = {
      MONGODB_URI: !!process.env.MONGODB_URI,
      GEMINI_API_KEY: !!process.env.GEMINI_API_KEY,
      NODE_ENV: process.env.NODE_ENV || "development",
    };

    // Test database connection
    let dbStatus = "disconnected";
    try {
      await dbConnect();
      dbStatus = "connected";
    } catch (error) {
      dbStatus = "error";
      console.error("Health check DB error:", error);
    }

    const healthStatus = {
      status: "ok",
      timestamp: new Date().toISOString(),
      environment: envCheck,
      database: dbStatus,
      uptime: process.uptime(),
    };

    return NextResponse.json(healthStatus);
  } catch (error) {
    console.error("Health check error:", error);
    return NextResponse.json(
      {
        status: "error",
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
