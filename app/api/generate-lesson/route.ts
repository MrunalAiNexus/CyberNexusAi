import { generateText } from 'ai'
import { createGroq } from '@ai-sdk/groq'

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(req: Request) {
  try {
    const { topic, level } = await req.json()

    if (!topic) {
      return Response.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: `Generate a comprehensive cybersecurity lesson on the topic: "${topic}" at ${level || 'beginner'} level.

Include:
1. Introduction and importance
2. Key concepts and definitions
3. Step-by-step explanation
4. Real-world examples
5. Best practices
6. Common mistakes to avoid

Format with clear headings and numbered lists for readability.
Keep the tone educational and engaging.`,
      maxTokens: 2000,
    })

    return Response.json({
      content: text,
      topic,
      level,
    })
  } catch (error) {
    console.error('Lesson generation error:', error)
    return Response.json(
      { error: 'Failed to generate lesson' },
      { status: 500 }
    )
  }
}
