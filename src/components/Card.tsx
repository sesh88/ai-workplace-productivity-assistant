import React from 'react'

export default function Card({children, title}:{children:React.ReactNode,title?:string}){
  return (
    <div className="bg-white rounded-lg shadow p-4">
      {title && <h3 className="font-semibold text-lg mb-2">{title}</h3>}
      {children}
    </div>
  )
}
