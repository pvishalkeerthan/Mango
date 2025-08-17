import { Check, TrendingUp, Clock, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StepIndicator({ currentStep, steps }) {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-8">
      <div className="relative">
        {/* Enhanced Progress Line with Gradient */}
        <div className="absolute top-6 left-0 w-full h-1 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full shadow-sm">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 rounded-full transition-all duration-1000 ease-out shadow-lg relative overflow-hidden"
            style={{ 
              width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` 
            }}
          >
            {/* Animated shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
          </div>
        </div>
        
        {/* Steps */}
        <div className="relative flex justify-between">
          {steps.map((step, index) => {
            const isCompleted = step.id < currentStep
            const isCurrent = step.id === currentStep
            const isUpcoming = step.id > currentStep
            
            return (
              <div key={step.id} className="flex flex-col items-center group">
                {/* Enhanced Step Circle */}
                <div className="relative z-10 mb-6">
                  <div
                    className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-500 shadow-xl border-4 relative overflow-hidden",
                      isCompleted && "bg-gradient-to-br from-emerald-400 via-green-500 to-emerald-600 text-white border-emerald-400 scale-110 shadow-emerald-200",
                      isCurrent && "bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600 text-white border-blue-400 scale-125 shadow-blue-200",
                      isUpcoming && "bg-gradient-to-br from-white to-gray-50 text-gray-400 border-gray-300 hover:border-gray-400 hover:shadow-lg hover:scale-105"
                    )}
                  >
                    {/* Background glow effect */}
                    {(isCompleted || isCurrent) && (
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent"></div>
                    )}
                    
                    {isCompleted ? (
                      <CheckCircle2 className="w-7 h-7 drop-shadow-lg relative z-10" />
                    ) : (
                      <span className="font-black text-xl relative z-10">{step.id}</span>
                    )}
                  </div>
                  
                  {/* Enhanced pulse animation for current step */}
                  {isCurrent && (
                    <>
                      <div className="absolute inset-0 rounded-full bg-blue-500 opacity-20 animate-ping scale-150" />
                      <div className="absolute inset-0 rounded-full bg-purple-500 opacity-15 animate-ping scale-125 delay-200" />
                    </>
                  )}

                  {/* Completion sparkle effect */}
                  {isCompleted && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce">
                      <div className="w-2 h-2 bg-white rounded-full m-1"></div>
                    </div>
                  )}
                </div>
                
                {/* Enhanced Step Content */}
                <div className="text-center max-w-[180px]">
                  <h3 className={cn(
                    "text-lg font-bold mb-3 transition-all duration-500",
                    isCompleted && "text-emerald-700 transform scale-105",
                    isCurrent && "text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text transform scale-110",
                    isUpcoming && "text-gray-400"
                  )}>
                    {step.title}
                  </h3>
                  
                  {step.description && (
                    <p className={cn(
                      "text-sm leading-relaxed transition-all duration-500 mb-4 font-medium",
                      isCompleted && "text-emerald-600",
                      isCurrent && "text-blue-600 font-semibold", 
                      isUpcoming && "text-gray-400"
                    )}>
                      {step.description}
                    </p>
                  )}
                  
                  {/* Enhanced Status Badge */}
                  <div className="mt-3">
                    {isCompleted && (
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border-2 border-emerald-200 shadow-lg transform hover:scale-105 transition-transform duration-200">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Complete
                      </span>
                    )}
                    {isCurrent && (
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-blue-100 via-purple-100 to-indigo-100 text-blue-800 border-2 border-blue-200 shadow-lg animate-pulse">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
                        Active
                      </span>
                    )}
                    {isUpcoming && (
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-gray-50 to-gray-100 text-gray-600 border-2 border-gray-200 shadow-sm">
                        <Clock className="w-4 h-4 mr-2" />
                        Pending
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      
      {/* Enhanced Progress Summary Card */}
      <div className="mt-12 bg-gradient-to-br from-white via-blue-50/50 to-purple-50/50 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-blue-200/20 to-transparent rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-200/20 to-transparent rounded-full blur-xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-lg">
                  Progress Overview
                </h4>
                <p className="text-sm text-gray-600 font-medium">
                  Step {currentStep} of {steps.length}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text">
                {Math.round(((currentStep - 1) / (steps.length - 1)) * 100)}%
              </div>
              <p className="text-sm font-semibold text-gray-600">Complete</p>
            </div>
          </div>
          
          <div className="w-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full h-4 shadow-inner relative overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 h-4 rounded-full transition-all duration-1000 shadow-lg relative overflow-hidden"
              style={{ 
                width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` 
              }}
            >
              {/* Animated progress bar shimmer */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-pulse"></div>
              
              {/* Progress bar glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-300/50 via-purple-300/50 to-indigo-300/50 blur-sm"></div>
            </div>
            
            {/* Progress milestones */}
            <div className="absolute inset-0 flex justify-between items-center px-2">
              {steps.map((_, index) => (
                <div 
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index < currentStep 
                      ? 'bg-white shadow-lg' 
                      : index === currentStep - 1 
                        ? 'bg-white/80 animate-pulse' 
                        : 'bg-gray-400/50'
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* Additional progress info */}
          <div className="mt-6 flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full"></div>
              <span className="font-semibold text-gray-700">
                {currentStep - 1} step{currentStep !== 2 ? 's' : ''} completed
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-gray-300 to-gray-400 rounded-full"></div>
              <span className="font-semibold text-gray-700">
                {steps.length - currentStep + 1} step{steps.length - currentStep + 1 !== 1 ? 's' : ''} remaining
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}