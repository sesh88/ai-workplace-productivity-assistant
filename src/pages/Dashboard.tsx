import React from 'react'
import Sidebar from '../components/Sidebar'
import Card from '../components/Card'
import EmailGenerator from '../features/email/EmailGenerator'

export default function Dashboard(){
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-sky-600">AI Workplace Productivity Assistant</h1>
          <p className="text-gray-600 mt-2">Automate daily work tasks with AI-powered tools.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <Card title="Smart Email Generator">
              <EmailGenerator />
            </Card>

            <Card title="Meeting Notes Summarizer">
              <div className="text-sm text-gray-600">Coming soon — paste a transcript to summarize key points and actions.</div>
            </Card>

            <Card title="AI Task Planner">
              <div className="text-sm text-gray-600">Coming soon — prioritize tasks and suggest schedule slots (Google Calendar mock available).</div>
            </Card>

            <Card title="AI Research Assistant">
              <div className="text-sm text-gray-600">Coming soon — synthesize research and return references.</div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
