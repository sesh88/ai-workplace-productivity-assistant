import React, {useState} from 'react'
import { LoadingSpinner } from '../../components/LoadingSpinner'
import Disclaimer from '../../components/Disclaimer'

type Result = {subject:string, body:string, followups?:string[]}

export default function EmailGenerator(){
  const [audience,setAudience]=useState('manager')
  const [tone,setTone]=useState('Professional')
  const [intent,setIntent]=useState('Provide an update and request approval')
  const [context,setContext]=useState('Project Alpha is on track; we need approval for next milestone spend')
  const [loading,setLoading]=useState(false)
  const [result,setResult]=useState<Result | null>(null)
  const [error,setError]=useState<string| null>(null)

  async function generate(){
    setLoading(true); setError(null); setResult(null)
    try{
      const res = await fetch('/api/email',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({audience,tone,intent,context})})
      if(!res.ok) throw new Error(await res.text())
      const data = await res.json()
      setResult(data as Result)
    }catch(err:any){
      setError(err.message || 'Error')
    }finally{setLoading(false)}
  }

  return (
    <div>
      <div className="space-y-2">
        <div className="flex gap-2">
          <input value={audience} onChange={e=>setAudience(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Audience (e.g., manager, client)" />
          <input value={tone} onChange={e=>setTone(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Tone (e.g., formal, friendly)" />
        </div>
        <input value={intent} onChange={e=>setIntent(e.target.value)} className="w-full p-2 border rounded" placeholder="Intent" />
        <textarea value={context} onChange={e=>setContext(e.target.value)} className="w-full p-2 border rounded" rows={4} placeholder="Context and details" />

        <div className="flex items-center gap-2">
          <button onClick={generate} className="bg-sky-600 text-white px-4 py-2 rounded">Generate</button>
          {loading && <LoadingSpinner />}
        </div>

        {error && <div className="text-red-500">{error}</div>}

        {result && (
          <div className="mt-4 bg-gray-50 p-3 rounded">
            <div className="text-sm text-gray-500">Subject</div>
            <div className="font-semibold">{result.subject}</div>
            <div className="mt-3 text-sm text-gray-500">Body</div>
            <div className="whitespace-pre-wrap mt-1">{result.body}</div>

            {result.followups && (
              <div className="mt-3">
                <div className="text-sm text-gray-500">Follow-ups</div>
                <ul className="list-disc ml-5">
                  {result.followups.map((f,i)=><li key={i}>{f}</li>)}
                </ul>
              </div>
            )}

            <div className="mt-3 flex gap-2">
              <button onClick={()=>navigator.clipboard.writeText(result.body)} className="px-3 py-1 border rounded">Copy Body</button>
            </div>

            <Disclaimer />
          </div>
        )}
      </div>
    </div>
  )
}
