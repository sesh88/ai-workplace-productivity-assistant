import express from 'express'
import cors from 'cors'
import fetch from 'node-fetch'
import bodyParser from 'body-parser'
import {buildEmailPrompt} from './promptTemplates'

const app = express()
app.use(cors())
app.use(bodyParser.json())

const PORT = process.env.PORT || 4000
const OPENAI_KEY = process.env.OPENAI_API_KEY
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini'

if(!OPENAI_KEY){
  console.warn('Warning: OPENAI_API_KEY is not set. Mock responses will be used for development.')
}

app.post('/api/email', async (req,res) =>{
  const {audience,tone,intent,context} = req.body
  const messages = buildEmailPrompt({audience,tone,intent,context})

  if(!OPENAI_KEY){
    // Return a mocked response for local dev without key
    return res.json({
      subject: `Update: ${intent}`,
      body: `Hi ${audience},\n\n${context}\n\nBest regards,\nYour Name`,
      followups: ['Request approval for milestone', 'Send budget details']
    })
  }

  try{
    const resp = await fetch('https://api.openai.com/v1/chat/completions',{
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        'Authorization': `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({model: OPENAI_MODEL, messages, max_tokens: 500, temperature: 0.2})
    })
    if(!resp.ok){
      const text = await resp.text()
      return res.status(500).send(text)
    }
    const data = await resp.json()
    const content = data.choices?.[0]?.message?.content || ''
    // Expect JSON response from model; try to parse
    let parsed = null
    try{ parsed = JSON.parse(content) }catch(e){
      // fallback: wrap text
      parsed = {subject:'(generated)', body: content}
    }
    res.json(parsed)
  }catch(e:any){
    res.status(500).send(e.message)
  }
})

app.listen(PORT, ()=>{
  console.log(`Server listening on ${PORT}`)
})
