'use client'

import { useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'

export default function ChatbotPage() {
  const [input, setInput] = useState('')

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
    }),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || status === 'streaming') return

    sendMessage({ text: input })
    setInput('')
  }

  return (
    <div className="min-h-screen bg-background text-foreground cyber-grid">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-glow mb-2">CyberAcademy AI Tutor</h1>
          <p className="text-muted-foreground">
            Ask questions about cybersecurity concepts, get help with assignments, or discuss security topics
          </p>
        </div>

        <Card className="border-2 border-primary/20 bg-card glow-neon">
          <div className="flex flex-col h-[600px]">
            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🤖</div>
                    <p className="text-muted-foreground mb-4">
                      Welcome to the AI Tutor! Ask me anything about cybersecurity.
                    </p>
                    <div className="space-y-2 text-sm text-muted-foreground max-w-sm">
                      <p>Example questions:</p>
                      <ul className="text-left">
                        <li>• What is SSL/TLS encryption?</li>
                        <li>• How do firewalls work?</li>
                        <li>• Explain SQL injection vulnerabilities</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-none'
                        : 'bg-muted text-foreground rounded-bl-none border border-primary/20'
                    }`}
                  >
                    <div className="text-sm leading-relaxed">
                      {message.parts
                        ?.filter((p) => p.type === 'text')
                        .map((p) => p.text)
                        .join('')}
                    </div>
                  </div>
                </div>
              ))}

              {status === 'streaming' && (
                <div className="flex gap-3">
                  <div className="max-w-xs lg:max-w-md px-4 py-3 rounded-lg bg-muted text-foreground rounded-bl-none border border-primary/20">
                    <Spinner className="w-5 h-5" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="border-t border-border p-4">
              <form onSubmit={handleSubmit} className="flex gap-3">
                <Input
                  placeholder="Ask a cybersecurity question..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={status === 'streaming'}
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                />
                <Button
                  type="submit"
                  disabled={!input.trim() || status === 'streaming'}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow-neon"
                >
                  {status === 'streaming' ? <Spinner className="w-4 h-4" /> : 'Send'}
                </Button>
              </form>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
