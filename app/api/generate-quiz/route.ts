import { generateText } from 'ai'
import { createGroq } from '@ai-sdk/groq'

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: string
  explanation: string
}

export async function POST(req: Request) {
  try {
    const { topic, difficulty = 'intermediate', numQuestions = 5 } = await req.json()

    if (!topic) {
      return Response.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: `Generate ${numQuestions} multiple choice quiz questions about "${topic}" at ${difficulty} difficulty level.

Return the response as a JSON array with this exact structure:
[
  {
    "id": "1",
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Option A",
    "explanation": "Why this is correct and why others are wrong"
  }
]

Ensure:
- Questions are focused on cybersecurity
- Options are plausible but clearly correct/incorrect
- Explanations are educational
- Difficulty matches the requested level
- Return ONLY valid JSON, no other text`,
      maxTokens: 2000,
    })

    let questions: QuizQuestion[] = []
    try {
      // Extract JSON from the response
      const jsonMatch = text.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        questions = JSON.parse(jsonMatch[0])
      }
    } catch (parseError) {
      console.error('JSON parse error:', parseError)
      return Response.json(
        { error: 'Failed to parse generated quiz' },
        { status: 500 }
      )
    }

    return Response.json({
      topic,
      difficulty,
      questions,
      totalQuestions: questions.length,
    })
  } catch (error) {
    console.error('Quiz generation error:', error)
    return Response.json(
      { error: 'Failed to generate quiz' },
      { status: 500 }
    )
  }
}
