# AI Workplace Productivity Assistant

Prototype: modern SaaS UI that helps professionals automate daily tasks using AI.

Features included in this commit:
- Smart Email Generator (frontend + backend)
- React + TypeScript + Vite + Tailwind
- Node/Express proxy to OpenAI (uses OPENAI_API_KEY env var)
- Structured prompt template for email generation
- Loading states, disclaimer, responsive layout

Getting started

1) Clone
   git clone https://github.com/sesh88/ai-workplace-productivity-assistant.git
2) Install
   npm install
3) Copy .env.example -> .env and set your OPENAI_API_KEY and OPENAI_MODEL
4) Run
   npm run dev

Local structure
- client/: frontend app
- server/: backend proxy

Notes
- Calendar integration is mocked. To add Google Calendar you'll need OAuth credentials and further backend work.

Disclaimer
AI-generated content may require human review.
