'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Mail, Loader2, CheckCircle, ExternalLink, Edit3, Send, Users, FileText, AlertCircle } from 'lucide-react'

export function ShareForm() {
  const [sessionId, setSessionId] = useState('')
  const [summaryId, setSummaryId] = useState('')
  const [summary, setSummary] = useState('')
  const [meetingTitle, setMeetingTitle] = useState('')
  const [recipients, setRecipients] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [previewUrl, setPreviewUrl] = useState('')
  const [lastError, setLastError] = useState('') // Debug info

  useEffect(() => {
    const storedSessionId = localStorage.getItem('sessionId')
    const storedSummaryId = localStorage.getItem('summaryId')
    const storedSummary = localStorage.getItem('summary')

    if (!storedSessionId || !storedSummaryId || !storedSummary) {
      window.location.href = '/'
      return
    }

    setSessionId(storedSessionId)
    setSummaryId(storedSummaryId)
    setSummary(storedSummary)

    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
    setMeetingTitle(`Meeting Summary - ${today}`)
  }, [])

  const validateEmails = (emailString) => {
    const emails = emailString
      .split(/[,;\s\n]+/) // Added \n for line breaks
      .map(email => email.trim())
      .filter(email => email)

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emails.filter(email => emailRegex.test(email))
  }

  const handleSummaryChange = async (newSummary) => {
    setSummary(newSummary)

    try {
      const response = await fetch('/api/edit', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          summaryId,
          editedContent: newSummary
        })
      })

      if (!response.ok) {
        console.error('Edit API failed:', response.status, response.statusText)
      }
    } catch (error) {
      console.error('Failed to save edits:', error)
    }
  }

  const handleSend = async () => {
    const validEmails = validateEmails(recipients)

    if (validEmails.length === 0) {
      toast.error("Please enter at least one valid email address")
      return
    }

    if (!meetingTitle.trim()) {
      toast.error("Please provide a meeting title")
      return
    }

    if (!summary.trim()) {
      toast.error("Summary cannot be empty")
      return
    }

    setIsSending(true)
    setLastError('') // Clear previous errors

    try {
      console.log('Sending request with:', {
        sessionId: sessionId.substring(0, 8) + '...',
        summaryId: summaryId.substring(0, 8) + '...',
        recipients: validEmails,
        meetingTitle: meetingTitle.trim(),
        summaryLength: summary.length
      })

      const response = await fetch('/api/share', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          sessionId,
          summaryId,
          recipients: validEmails,
          meetingTitle: meetingTitle.trim(),
          summary: summary.trim() // Include summary in case API needs it
        })
      })

      console.log('API Response Status:', response.status, response.statusText)

      // Handle different response types
      let data
      const contentType = response.headers.get('content-type')
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json()
      } else {
        const textResponse = await response.text()
        console.error('Non-JSON response:', textResponse)
        throw new Error(`Server returned ${response.status}: ${textResponse.substring(0, 200)}`)
      }

      console.log('API Response Data:', data)

      if (response.ok && data.success) {
        setIsSuccess(true)
        if (data.previewURL) {
          setPreviewUrl(data.previewURL)
        }

        toast.success(`Summary sent successfully to ${validEmails.length} recipient${validEmails.length > 1 ? 's' : ''}!`)
      } else {
        const errorMessage = data?.error || data?.message || `Server error: ${response.status}`
        setLastError(errorMessage)
        throw new Error(errorMessage)
      }
    } catch (error) {
      console.error('Share API Error:', error)
      setLastError(error.message)
      
      // More specific error messages
      if (error.message.includes('fetch')) {
        toast.error("Connection failed. Please check your internet and try again.")
      } else if (error.message.includes('500')) {
        toast.error("Server error. Please try again in a moment.")
      } else if (error.message.includes('404')) {
        toast.error("API endpoint not found. Please contact support.")
      } else {
        toast.error(error.message || "Failed to send summary. Please try again.")
      }
    } finally {
      setIsSending(false)
    }
  }

  const recipientEmails = validateEmails(recipients)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-6 shadow-lg">
            <Send className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Finalize & Share
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Review your AI-generated summary and distribute it to your team
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-blue-50/30">
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg mr-4">
                    <Edit3 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-semibold text-slate-900">
                      Summary Editor
                    </CardTitle>
                    <CardDescription className="text-slate-600 mt-1">
                      Make final adjustments to ensure accuracy and completeness
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  <Textarea
                    value={summary}
                    onChange={(e) => handleSummaryChange(e.target.value)}
                    className="min-h-[500px] font-mono text-sm leading-relaxed border-slate-200 focus:border-blue-400 focus:ring-blue-400 resize-none"
                    placeholder="Your AI-generated summary will appear here for editing..."
                  />
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center text-sm text-slate-500">
                      <FileText className="w-4 h-4 mr-2" />
                      <span className="font-medium">{summary.length.toLocaleString()}</span>
                      <span className="ml-1">characters</span>
                    </div>
                    <div className="flex items-center text-sm text-emerald-600 font-medium">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></div>
                      Auto-saved
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-purple-50/30">
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-indigo-100 rounded-lg mr-4">
                    <Mail className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-semibold text-slate-900">
                      Distribution
                    </CardTitle>
                    <CardDescription className="text-slate-600 mt-1">
                      Send to your team members
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {!isSuccess ? (
                  <div className="space-y-6">
                    {/* Debug Info - Remove in production */}
                    {lastError && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-start">
                          <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-red-800">Last Error:</p>
                            <p className="text-xs text-red-600 mt-1 font-mono">{lastError}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-slate-700">
                        Meeting Title
                      </label>
                      <Input
                        value={meetingTitle}
                        onChange={(e) => setMeetingTitle(e.target.value)}
                        placeholder="Weekly Team Standup - Jan 15, 2025"
                        className="border-slate-200 focus:border-indigo-400 focus:ring-indigo-400"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-slate-700">
                        Recipients
                      </label>
                      <Textarea
                        value={recipients}
                        onChange={(e) => setRecipients(e.target.value)}
                        placeholder="john.doe@company.com&#10;sarah.smith@company.com&#10;team@company.com"
                        className="min-h-[120px] border-slate-200 focus:border-indigo-400 focus:ring-indigo-400"
                      />
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-slate-500">
                          Separate emails with commas, spaces, or line breaks
                        </p>
                        {recipientEmails.length > 0 && (
                          <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 border-emerald-200">
                            <Users className="w-3 h-3 mr-1" />
                            {recipientEmails.length} valid
                          </Badge>
                        )}
                      </div>
                    </div>

                    {recipientEmails.length > 0 && (
                      <div className="space-y-3">
                        <label className="block text-sm font-semibold text-slate-700">
                          Recipients Preview
                        </label>
                        <div className="max-h-32 overflow-y-auto space-y-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                          {recipientEmails.map((email, index) => (
                            <div key={index} className="flex items-center">
                              <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                              <span className="text-sm text-slate-700 font-medium">{email}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <Button 
                      onClick={handleSend}
                      disabled={isSending || recipientEmails.length === 0 || !summary.trim()}
                      className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
                      size="lg"
                    >
                      {isSending ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Sending Summary...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send to {recipientEmails.length || 0} Recipients
                        </>
                      )}
                    </Button>
                  </div>
                ) : (
                  <div className="text-center space-y-6 py-8">
                    <div className="mx-auto w-20 h-20 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-emerald-700">
                        Successfully Delivered!
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        Your meeting summary has been sent to <span className="font-semibold text-slate-800">{recipientEmails.length}</span> team member{recipientEmails.length > 1 ? 's' : ''}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {previewUrl && (
                        <Button
                          variant="outline"
                          onClick={() => window.open(previewUrl, '_blank')}
                          className="w-full border-slate-300 hover:bg-slate-50"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Preview Email
                        </Button>
                      )}

                      <Button
                        onClick={() => window.location.href = '/'}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold"
                      >
                        Create New Summary
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}