import Groq from 'groq-sdk'
import systemPrompt from '../../../lib/systemPromt'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function POST(request: Request) {
    try {
        const { messages } = await request.json()

        const stream = await groq.chat.completions.create({
            model: 'llama-3.3-70b-versatile',
            max_tokens: 300,
            stream: true,
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages,
            ],
        })

        const encoder = new TextEncoder()
        const readable = new ReadableStream({
            async start(controller) {
                for await (const chunk of stream) {
                    const text = chunk.choices[0]?.delta?.content ?? ''
                    if (text) controller.enqueue(encoder.encode(text))
                }
                controller.close()
            },
        })

        return new Response(readable, {
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        })
    }   catch(err) {
        console.error('Groq error: ', err)
        return new Response('Something went wrong.', { status: 500 })
    }
}