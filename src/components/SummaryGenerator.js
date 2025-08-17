"use client";

import { useState, useEffect } from "react";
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
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  Sparkles,
  Loader2,
  RefreshCw,
  Edit3,
  Wand2,
  Brain,
  Target,
  FileText,
  ArrowRight,
  Zap,
  Eye,
  Search,
} from "lucide-react";
import { toast } from "sonner";

// Universal prompt templates that work for ANY content type
const promptTemplates = [
  {
    id: "smart_summary",
    title: "Smart Summary",
    description: "Adaptive overview for any content",
    icon: Eye,
    color: "from-blue-500 to-cyan-600",
    prompt: "Create a concise, intelligent summary that adapts to the content type. Identify what type of content this is and provide the most relevant overview. Focus on the main purpose, key points, and essential takeaways. Use clear formatting with bullet points or sections as appropriate."
  },
  {
    id: "key_insights",
    title: "Key Insights",
    description: "Extract actionable intelligence",
    icon: Target,
    color: "from-purple-500 to-indigo-600",
    prompt: "Extract the most important insights and actionable intelligence from this content. Identify patterns, key findings, critical decisions, and actionable items. Present them in order of importance with clear explanations of why each point matters."
  },
  {
    id: "comprehensive",
    title: "Comprehensive Analysis",
    description: "Deep dive into all aspects",
    icon: Search,
    color: "from-emerald-500 to-teal-600",
    prompt: "Provide a thorough, comprehensive analysis of this content. Break it down into logical sections covering all major topics discussed. Include context, details, implications, and any relevant background information. Maintain the chronological flow where applicable and ensure no important information is missed."
  },
];

export function SummaryGenerator() {
  const [sessionId, setSessionId] = useState("");
  const [prompt, setPrompt] = useState("");
  const [summary, setSummary] = useState("");
  const [summaryId, setSummaryId] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [refinementPrompt, setRefinementPrompt] = useState("");
  const [progress, setProgress] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState("smart_summary");
  const router = useRouter();

  useEffect(() => {
    const storedSessionId = localStorage.getItem("sessionId");
    if (!storedSessionId) {
      router.push("/");
      return;
    }
    setSessionId(storedSessionId);
    setPrompt(promptTemplates[0].prompt); // Default to smart summary
  }, [router]);

  const selectTemplate = (template) => {
    setSelectedTemplate(template.id);
    setPrompt(template.prompt);
  };

  const generateSummary = async () => {
    if (!prompt.trim()) {
      toast("Instructions required", {
        description: "Please provide instructions for your analysis",
      });
      
      return;
    }

    setIsGenerating(true);
    setProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 10, 90));
    }, 200);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          sessionId, 
          prompt,
          templateId: selectedTemplate // Send template ID for better caching
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSummary(data.summary);
        setSummaryId(data.summaryId);
        setProgress(100);

        if (data.cached) {
          toast("Retrieved from cache", {
            description: "Found a previous analysis with these instructions",
          });          
        } else {
          toast("Analysis completed successfully!", {
            description: "Your AI-powered analysis is ready for review",
          });          
        }
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      toast("Generation failed", {
        description: "Unable to generate analysis. Please try again.",
      });
      
      setProgress(0);
    } finally {
      clearInterval(progressInterval);
      setIsGenerating(false);
    }
  };

  const refineSummary = async () => {
    if (!refinementPrompt.trim()) return;

    setIsRefining(true);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          prompt: refinementPrompt,
          isRefinement: true
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSummary(data.summary);
        setSummaryId(data.summaryId);
        setRefinementPrompt("");
        toast("Analysis refined successfully!", {
          description: "Your content has been updated with new instructions",
        });        
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      toast("Refinement failed", {
        description: "Unable to refine analysis. Please try again.",
      });
      
    } finally {
      setIsRefining(false);
    }
  };

  const proceedToEdit = () => {
    localStorage.setItem("summaryId", summaryId);
    localStorage.setItem("summary", summary);
    router.push("/share");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl mb-6 shadow-lg">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Universal AI Analysis
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Intelligent content analysis that adapts to any type of content
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-8">
          {/* Analysis Configuration - Takes up 2/5 of the space */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="border-b border-slate-100 bg-gradient-to-r from-purple-50 to-indigo-50/30">
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-lg mr-4">
                    <Wand2 className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-semibold text-slate-900">
                      Configure Analysis
                    </CardTitle>
                    <CardDescription className="text-slate-600 mt-1">
                      Choose how you want to analyze your content
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Template Selection */}
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-slate-700">
                    Analysis Templates
                  </label>
                  <div className="space-y-3">
                    {promptTemplates.map((template) => (
                      <Card
                        key={template.id}
                        className={`cursor-pointer transition-all duration-200 hover:shadow-md border-2 ${
                          selectedTemplate === template.id
                            ? "border-blue-300 bg-blue-50/50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                        onClick={() => selectTemplate(template)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-4">
                            <div
                              className={`flex items-center justify-center w-10 h-10 bg-gradient-to-r ${template.color} rounded-lg shadow-sm`}
                            >
                              <template.icon className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-slate-900 text-sm">
                                {template.title}
                              </h4>
                              <p className="text-xs text-slate-600 mt-1">
                                {template.description}
                              </p>
                            </div>
                            {selectedTemplate === template.id && (
                              <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                                Selected
                              </Badge>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-slate-500">
                      Or customize
                    </span>
                  </div>
                </div>

                {/* Custom Prompt */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-700">
                    Custom Analysis Instructions
                  </label>
                  <Textarea
                    value={prompt}
                    onChange={(e) => {
                      setPrompt(e.target.value);
                      setSelectedTemplate("custom");
                    }}
                    placeholder="Describe exactly how you want your content analyzed and what to focus on..."
                    className="min-h-[120px] border-slate-200 focus:border-purple-400 focus:ring-purple-400"
                  />
                  <p className="text-xs text-slate-500">
                    Works with any content type - meetings, documents, code, research, etc.
                  </p>
                </div>

                <Button
                  onClick={generateSummary}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full h-12 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing Content...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate AI Analysis
                    </>
                  )}
                </Button>

                {isGenerating && (
                  <div className="space-y-3">
                    <Progress value={progress} className="h-2" />
                    <div className="text-center space-y-1">
                      <p className="text-sm font-medium text-slate-700">
                        AI Processing in Progress
                      </p>
                      <p className="text-xs text-slate-500">
                        Analyzing your content and applying custom instructions...
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Analysis Output - Takes up 3/5 of the space */}
          <div className="lg:col-span-3">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-blue-50/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex items-center justify-center w-10 h-10 bg-emerald-100 rounded-lg mr-4">
                      <FileText className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-semibold text-slate-900">
                        AI Generated Analysis
                      </CardTitle>
                      <CardDescription className="text-slate-600 mt-1">
                        Review and refine your analysis below
                      </CardDescription>
                    </div>
                  </div>
                  {summary && (
                    <Badge
                      variant="secondary"
                      className="bg-emerald-100 text-emerald-700 border-emerald-200"
                    >
                      Ready
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="min-h-[400px] max-h-[600px] p-6 border-2 border-slate-200 rounded-xl bg-slate-50/50 overflow-y-auto">
                  {summary ? (
                    <div className="prose prose-slate max-w-none">
                      <pre className="whitespace-pre-wrap text-sm font-mono leading-relaxed text-slate-800">
                        {summary}
                      </pre>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
                      <div className="p-4 bg-slate-100 rounded-full">
                        <Brain className="w-12 h-12" />
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-medium">
                          Waiting for AI Analysis
                        </p>
                        <p className="text-sm">
                          Your intelligent analysis will appear here
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {summary && (
                  <div className="space-y-4">
                    {/* Refinement Input */}
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-slate-700">
                        Refine Analysis
                      </label>
                      <div className="flex gap-3">
                        <Input
                          value={refinementPrompt}
                          onChange={(e) => setRefinementPrompt(e.target.value)}
                          placeholder="e.g., Make it shorter, Add more details, Focus on specific aspects..."
                          className="border-slate-200 focus:border-emerald-400 focus:ring-emerald-400"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault();
                              refineSummary();
                            }
                          }}
                        />
                        <Button
                          onClick={refineSummary}
                          disabled={isRefining || !refinementPrompt.trim()}
                          className="px-6 bg-emerald-600 hover:bg-emerald-700"
                        >
                          {isRefining ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <RefreshCw className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      <p className="text-xs text-slate-500">
                        Ask the AI to modify the analysis with follow-up instructions
                      </p>
                    </div>

                    {/* Proceed Button */}
                    <Button
                      onClick={proceedToEdit}
                      className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                      size="lg"
                    >
                      <Edit3 className="w-5 h-5 mr-2" />
                      Edit & Share Analysis
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}