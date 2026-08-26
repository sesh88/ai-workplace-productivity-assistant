import React from 'react'

export default function Sidebar() {
  return (
    <div className="w-64 bg-white h-full border-r p-4 flex flex-col">
      <div className="text-2xl font-semibold text-sky-600">AI Workplace</div>
      <nav className="mt-8 flex-1">
        <ul>
          <li className="py-2 text-slate-700">Dashboard</li>
          <li className="py-2 text-slate-700">Email Generator</li>
          <li className="py-2 text-slate-700">Meeting Summaries</li>
          <li className="py-2 text-slate-700">Task Planner</li>
          <li className="py-2 text-slate-700">Research Assistant</li>
          <li className="py-2 text-slate-700">Chatbot</li>
        </ul>
      </nav>
      <div className="text-xs text-slate-500">AI-generated content may require human review</div>
    </div>
  )
}
