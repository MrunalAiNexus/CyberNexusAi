'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { BookOpen, MessageSquare, Clock, ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function LessonDetailPage() {
  const params = useParams();
  const lessonId = params.id;
  const [chatMessages, setChatMessages] = useState<Array<{ role: string; content: string }>>([
    { role: 'assistant', content: 'Hello! I\'m your AI learning assistant. Ask me anything about this lesson!' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isLoadingChat, setIsLoadingChat] = useState(false);

  // Mock lesson data
  const lesson = {
    id: lessonId,
    title: 'Network Fundamentals',
    category: 'Beginner',
    duration: '45 min',
    progress: 75,
    content: `
# Network Fundamentals

## What is Networking?

Networking refers to the practice of connecting computers and other devices together to share information and resources.

### The OSI Model

The OSI (Open Systems Interconnection) model is a conceptual framework that describes how network communication works. It has 7 layers:

1. **Physical Layer** - Deals with physical transmission of data over network cables
2. **Data Link Layer** - Manages data frames between nodes on a network
3. **Network Layer** - Handles routing and logical addressing (IP addresses)
4. **Transport Layer** - Manages end-to-end delivery of data (TCP/UDP)
5. **Session Layer** - Establishes and maintains connections
6. **Presentation Layer** - Translates and encrypts data
7. **Application Layer** - Where user applications operate

### Key Protocols

- **IP (Internet Protocol)** - Core protocol for routing data
- **TCP (Transmission Control Protocol)** - Ensures reliable, ordered delivery
- **UDP (User Datagram Protocol)** - Faster but less reliable than TCP
- **DNS (Domain Name System)** - Translates domain names to IP addresses
- **HTTPS** - Secure version of HTTP for web communication

## Network Security Basics

Understanding network fundamentals is crucial for cybersecurity. Attackers often exploit knowledge gaps in how networks work.

### Common Threats
- Man-in-the-middle attacks
- Packet sniffing
- Denial of Service (DoS) attacks
- Network scanning and reconnaissance

In the next section, we'll learn how to defend against these threats.
    `.trim(),
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    setChatMessages((prev) => [...prev, { role: 'user', content: chatInput }]);
    setChatInput('');
    setIsLoadingChat(true);

    // Simulate AI response
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'That\'s a great question! In the context of this lesson, this topic is important because... [AI response would be generated here]',
        },
      ]);
      setIsLoadingChat(false);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-background cyber-grid">
      <Header />

      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto mb-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/lessons" className="hover:text-primary transition">Lessons</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{lesson.title}</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase">{lesson.category}</span>
                </div>
                <h1 className="text-4xl font-bold text-glow mb-2">{lesson.title}</h1>
              </div>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {lesson.duration}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-muted rounded-full h-3 mb-2">
              <div
                className="bg-primary rounded-full h-3 transition-all"
                style={{ width: `${lesson.progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-muted-foreground">{lesson.progress}% complete</p>
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Lesson Content */}
            <div className="md:col-span-2">
              <div className="bg-card border border-border rounded-xl p-8 glow-neon-blue mb-8">
                <div className="prose prose-invert max-w-none">
                  <div className="text-foreground space-y-6">
                    {lesson.content.split('\n\n').map((paragraph, index) => {
                      if (paragraph.startsWith('#')) {
                        const level = paragraph.match(/^#+/)?.[0].length || 2;
                        const text = paragraph.replace(/^#+\s/, '');
                        if (level === 1) {
                          return <h1 key={index} className="text-3xl font-bold text-primary mt-8 mb-4">{text}</h1>;
                        } else if (level === 2) {
                          return <h2 key={index} className="text-2xl font-bold text-primary mt-6 mb-3">{text}</h2>;
                        } else {
                          return <h3 key={index} className="text-xl font-semibold text-primary/90 mt-4 mb-2">{text}</h3>;
                        }
                      } else if (paragraph.startsWith('- ')) {
                        return (
                          <ul key={index} className="list-disc list-inside space-y-2 text-muted-foreground">
                            {paragraph.split('\n').map((item, idx) => (
                              <li key={idx}>{item.replace(/^- /, '')}</li>
                            ))}
                          </ul>
                        );
                      } else if (paragraph.startsWith('1.') || paragraph.startsWith('2.') || paragraph.startsWith('3.')) {
                        return (
                          <ol key={index} className="list-decimal list-inside space-y-2 text-muted-foreground">
                            {paragraph.split('\n').map((item, idx) => (
                              <li key={idx}>{item.replace(/^\d+\.\s/, '')}</li>
                            ))}
                          </ol>
                        );
                      } else {
                        return <p key={index} className="text-muted-foreground leading-relaxed">{paragraph}</p>;
                      }
                    })}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-neon flex-1">
                  {lesson.progress < 100 ? 'Mark as Complete' : 'Completed'}
                </Button>
                <Link href="/assignments" className="flex-1">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
                    Go to Assignments
                  </Button>
                </Link>
              </div>
            </div>

            {/* AI Chat Sidebar */}
            <div className="bg-card border border-border rounded-xl p-6 glow-neon-blue flex flex-col max-h-[700px]">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                AI Assistant
              </h2>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2">
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
                        msg.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isLoadingChat && (
                  <div className="flex justify-start">
                    <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg text-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100"></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 bg-input border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button
                  type="submit"
                  disabled={!chatInput.trim() || isLoadingChat}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2"
                >
                  Send
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
