import { StepIndicator } from '@/components/StepIndicator'
import { SummaryGenerator } from '@/components/SummaryGenerator'
import { Sparkles } from 'lucide-react'

const steps = [
  { id: 1, title: 'Upload' },
  { id: 2, title: 'Generate' },
  { id: 3, title: 'Share' }
]

export default function GeneratePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-6">
          <div className="p-3 bg-yellow-500 rounded-full">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Generate AI Summary
        </h1>
        <p className="text-lg text-gray-600">
          Customize how you want your meeting summary to look
        </p>
      </div>

      <StepIndicator currentStep={2} steps={steps} />
      <SummaryGenerator />
    </div>
  )
}