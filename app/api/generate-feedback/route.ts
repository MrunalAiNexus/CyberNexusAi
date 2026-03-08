import { generateText } from 'ai'
import { createGroq } from '@ai-sdk/groq'

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(req: Request) {
  try {
    const { assignmentTitle, userAnswer, expectedConcepts } = await req.json()

    if (!userAnswer || !assignmentTitle) {
      return Response.json(
        { error: 'Answer and assignment title are required' },
        { status: 400 }
      )
    }

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: `You are an expert cybersecurity instructor grading student work.

Assignment: ${assignmentTitle}
Expected Concepts to Cover: ${expectedConcepts || 'N/A'}

Student's Answer:
${userAnswer}

Provide detailed feedback including:
1. What they did well
2. What could be improved
3. Key concepts they may have missed
4. Specific suggestions for better understanding
5. Score out of 100 with justification
6. Resources for further learning

Be constructive and encouraging while maintaining high standards.`,
      maxTokens: 1500,
    })

    return Response.json({
      feedback: text,
      assignmentTitle,
    })
  } catch (error) {
    console.error('Feedback generation error:', error)
    return Response.json(
      { error: 'Failed to generate feedback' },
      { status: 500 }
    )
  }
}
