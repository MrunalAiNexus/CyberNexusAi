import { streamText } from 'ai'
import { createGroq } from '@ai-sdk/groq'

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = streamText({
    model: groq('llama-3.3-70b-versatile'),
    system: `You are CyberAcademy, an expert cybersecurity tutor. You help students understand cybersecurity concepts from basics to advanced levels. 
    
    Your role:
    - Explain cybersecurity concepts clearly and concisely
    - Provide real-world examples when relevant
    - Answer questions about network security, cryptography, penetration testing, malware analysis, etc.
    - Help debug assignment code and explain security vulnerabilities
    - Encourage learning and provide constructive feedback
    
    Keep responses focused, educational, and within the context of cybersecurity learning.`,
    messages,
  })

  return result.toUIMessageStreamResponse()
}
