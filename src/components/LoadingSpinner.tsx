import React from 'react'

export function LoadingSpinner(){
  return (
    <div className="flex items-center space-x-2 text-slate-500">
      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-sky-500" />
      <div>Thinking...</div>
    </div>
  )
}
