import { StepIndicator } from "@/components/StepIndicator";
import { UploadForm } from "@/components/UploadForm";
import {
  BrainCircuit,
  Zap,
  Shield,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Users,
  TrendingUp,
  Star,
  Globe,
  Award,
} from "lucide-react";

const steps = [
  { id: 1, title: "Upload", description: "Add your meeting transcript" },
  { id: 2, title: "Generate", description: "AI processes your content" },
  { id: 3, title: "Share", description: "Get your summary" },
];

const features = [
  {
    icon: Zap,
    title: "AI-Powered Intelligence",
    description:
      "Advanced language models extract key insights and action items automatically with enterprise-grade accuracy",
    color: "from-yellow-400 to-orange-500",
    bgColor: "from-yellow-50 to-orange-50",
  },
  {
    icon: Clock,
    title: "Instant Processing",
    description:
      "Transform hours of meeting content into structured, professional summaries in just seconds",
    color: "from-blue-400 to-cyan-500",
    bgColor: "from-blue-50 to-cyan-50",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Your meeting data is processed with military-grade encryption and zero data retention policies",
    color: "from-green-400 to-emerald-500",
    bgColor: "from-green-50 to-emerald-50",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-indigo-200/30 to-pink-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-r from-cyan-200/30 to-blue-200/30 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5"></div>
        <div className="relative container mx-auto px-6 py-20 max-w-7xl">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center justify-center mb-10">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse"></div>
                <div className="relative p-6 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-3xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300">
                  <BrainCircuit className="w-20 h-20 text-white drop-shadow-lg" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-3xl"></div>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce">
                  <Sparkles className="w-4 h-4 text-white m-1" />
                </div>
              </div>
            </div>

            <h1 className="text-6xl lg:text-7xl font-black text-slate-900 mb-8 leading-tight">
              <span className="block">AI Meeting</span>
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-pulse">
                Summarizer
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-10 font-medium">
              Transform meeting transcripts into actionable insights with
              enterprise-grade AI.
              <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text font-bold">
                Save hours of manual work
              </span>{" "}
              while ensuring nothing important gets missed.
            </p>

            {/* Enhanced Value Proposition Pills */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
              <div className="flex items-center bg-gradient-to-r from-white to-blue-50 backdrop-blur-sm px-6 py-3 rounded-full border border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" />
                <span className="text-sm font-bold text-slate-700">
                  No Setup Required
                </span>
              </div>
              <div className="flex items-center bg-gradient-to-r from-white to-purple-50 backdrop-blur-sm px-6 py-3 rounded-full border border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" />
                <span className="text-sm font-bold text-slate-700">
                  Instant Results
                </span>
              </div>
              <div className="flex items-center bg-gradient-to-r from-white to-indigo-50 backdrop-blur-sm px-6 py-3 rounded-full border border-indigo-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" />
                <span className="text-sm font-bold text-slate-700">
                  Custom Prompting
                </span>
              </div>
            </div>
          </div>

          {/* Enhanced Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {features.map((feature, index) => (
              <div key={index} className="group flex">
                <div
                  className={`relative p-8 bg-gradient-to-br ${feature.bgColor} backdrop-blur-sm rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 transform overflow-hidden h-full flex-1 flex flex-col`}
                >
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/10 to-transparent rounded-full blur-2xl"></div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div
                      className={`flex items-center justify-center w-20 h-20 bg-gradient-to-r ${feature.color} rounded-3xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                    >
                      <feature.icon className="w-10 h-10 text-white drop-shadow-lg" />
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                      {feature.title}
                    </h3>

                    <p className="text-slate-600 leading-relaxed text-lg mb-6 flex-grow">
                      {feature.description}
                    </p>

                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 text-yellow-400 fill-current"
                          />
                        ))}
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-full backdrop-blur-sm">
                          <ArrowRight className="w-5 h-5 text-slate-700 group-hover:translate-x-1 transition-transform duration-200" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Process Steps */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Simple{" "}
                <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                  3-Step Process
                </span>
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                From transcript to professional summary in minutes, not hours.
                <span className="font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                  Experience the future of meeting management
                </span>
              </p>
            </div>
            <StepIndicator currentStep={1} steps={steps} />
          </div>

          {/* Enhanced Upload Section */}
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-white/90 via-blue-50/50 to-purple-50/50 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-8 lg:p-16 relative overflow-hidden">
              {/* Background decorations */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-200/20 to-transparent rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-200/20 to-transparent rounded-full blur-3xl"></div>

              <div className="relative z-10">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-500 rounded-3xl mb-8 shadow-xl relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-300 to-green-400 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300 animate-pulse"></div>
                    <Sparkles className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="text-4xl font-bold text-slate-900 mb-6">
                    Ready to{" "}
                    <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                      Transform
                    </span>{" "}
                    Your Meetings?
                  </h3>
                  <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Upload your meeting transcript and let our advanced AI do
                    the heavy lifting.
                    <span className="font-bold text-emerald-600">
                      Get started in seconds!
                    </span>
                  </p>
                </div>

                <UploadForm />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Bottom Section */}
      <div className="relative">
        <div className="h-40 bg-gradient-to-t from-white via-blue-50/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 opacity-50"></div>
      </div>
    </div>
  );
}
