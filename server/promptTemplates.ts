export function buildEmailPrompt({audience,tone,intent,context}:{audience:string,tone:string,intent:string,context:string}){
  const system = `You are a professional assistant that writes concise, clear, and polite emails. Always return valid JSON with fields: subject (string), body (string), followups (array of strings). The body should be human-ready and include a closing. If important details are missing, ask a clarifying question instead of guessing.`

  const user = `Audience: ${audience}\nTone: ${tone}\nIntent: ${intent}\nContext: ${context}\n\nReturn the result as JSON only.`

  return [
    {role:'system', content: system},
    {role:'user', content: user}
  ]
}
