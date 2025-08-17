import { StepIndicator } from '@/components/StepIndicator'
import { ShareForm } from '@/components/ShareForm'
import { Mail, Check, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const steps = [
  { id: 1, title: 'Upload' },
  { id: 2, title: 'Generate' },
  { id: 3, title: 'Share' }
]

export default function SharePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navigation Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-slate-200/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/generate" 
              className="flex items-center text-slate-600 hover:text-slate-900 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Back to Generate</span>
            </Link>
            
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-emerald-600">Ready to Share</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-8">
            <div className="relative">
              {/* Main Icon */}
              <div className="p-6 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl shadow-2xl">
                <Mail className="w-12 h-12 text-white" />
              </div>
              
              {/* Success Badge */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <Check className="w-4 h-4 text-white" />
              </div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl opacity-20 blur-xl scale-110"></div>
            </div>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-5xl font-bold text-slate-900 leading-tight">
              Edit & Share 
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Summary
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Your AI-generated meeting summary is ready. Make final adjustments and 
              distribute it to your team members with just one click.
            </p>
            
            {/* Stats Pills */}
            <div className="flex items-center justify-center space-x-6 pt-4">
              <div className="flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-slate-200/60">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-sm font-medium text-slate-700">Step 3 of 3</span>
              </div>
              
              <div className="flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-slate-200/60">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                <span className="text-sm font-medium text-slate-700">100% Complete</span>
              </div>
              
              <div className="flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-slate-200/60">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                <span className="text-sm font-medium text-slate-700">Ready to Send</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-16">
          <StepIndicator currentStep={3} steps={steps} />
        </div>

        {/* Main Content */}
        <div className="relative">
          {/* Background Decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 via-transparent to-indigo-100/20 rounded-3xl"></div>
          
          {/* Content */}
          <div className="relative">
            <ShareForm />
          </div>
        </div>

       
       
      </div>
    </div>
  )
}