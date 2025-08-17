"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function UploadForm() {
  const [transcript, setTranscript] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!transcript.trim()) {
      toast.error("Please enter a meeting transcript");
      return;
    }

    setIsLoading(true);

    try {
      console.log("Attempting to upload transcript...");

      const response = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: transcript.trim() }),
      });

      console.log("Upload response status:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Upload failed:", response.status, errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      console.log("Upload response data:", data);

      if (data.success) {
        localStorage.setItem("sessionId", data.sessionId);
        localStorage.setItem("transcript", transcript.trim());
        toast.success("Transcript uploaded successfully");
        router.push("/generate");
      } else {
        throw new Error(data.error || "Unknown error occurred");
      }
    } catch (error) {
      console.error("Upload error details:", error);

      let errorMessage = "Failed to upload transcript. Please try again.";

      if (error.message.includes("Failed to fetch")) {
        errorMessage =
          "Network error. Please check your connection and try again.";
      } else if (error.message.includes("HTTP 500")) {
        errorMessage = "Server error. Please try again later.";
      } else if (error.message.includes("HTTP 400")) {
        errorMessage =
          "Invalid data. Please check your transcript and try again.";
      }

      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type === "text/plain") {
      const reader = new FileReader();
      reader.onload = (e) => {
        setTranscript(e.target?.result);
      };
      reader.readAsText(file);
    } else {
      toast.error("Please select a text file (.txt)");
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 p-3 bg-indigo-100 rounded-full w-fit">
          <Upload className="w-8 h-8 text-indigo-600" />
        </div>
        <CardTitle className="text-2xl">Upload Meeting Transcript</CardTitle>
        <CardDescription>
          Paste your meeting notes or upload a text file to get started
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Meeting Transcript</label>
            <Textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Paste your meeting transcript here..."
              className="min-h-[200px] resize-none"
            />
            <p className="text-sm text-gray-500">
              {transcript.length} characters
            </p>
          </div>

          <div className="text-center">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 mb-4">
              <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">
                Or upload a text file
              </p>
              <input
                type="file"
                accept=".txt"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                Choose File
              </Button>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isLoading || !transcript.trim()}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              "Continue to Summary Generation"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
