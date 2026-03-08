'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Code, MessageSquare, ChevronRight, Home, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function AssignmentDetailPage() {
  const params = useParams();
  const assignmentId = params.id;
  const [currentTab, setCurrentTab] = useState<'description' | 'quiz' | 'feedback'>('description');
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // Mock assignment data
  const assignment = {
    id: assignmentId,
    title: 'Network Packet Analysis',
    difficulty: 'Beginner',
    points: 100,
    status: 'in-progress',
    description: `
# Network Packet Analysis Assignment

## Objective
Learn to analyze network packets and identify security threats using packet capture tools.

## Prerequisites
- Understanding of OSI model (from Lesson 1)
- Basic knowledge of TCP/IP protocols
- Familiarity with command-line tools

## Tasks

### Task 1: Capture Network Traffic
1. Download and install Wireshark
2. Capture HTTP traffic from visiting a website
3. Save the capture file (.pcap)

### Task 2: Analyze Packets
1. Open the capture file in Wireshark
2. Identify the following:
   - Source and destination IP addresses
   - Protocol types used (TCP, UDP, DNS, etc.)
   - Port numbers and services
   - Any unencrypted data transmission

### Task 3: Security Assessment
1. Identify potential security issues
2. Document vulnerabilities found
3. Propose mitigation strategies
4. Create a summary report

## Submission Requirements
- Packet capture file (.pcap)
- Detailed analysis report (PDF or Word)
- Screenshots of key findings
- Recommendations for security improvements

## Resources
- Wireshark User Guide
- TCP/IP Protocol Overview
- Network Security Best Practices
- Packet Analysis Tutorial Videos
    `.trim(),

    quiz: [
      {
        id: 1,
        question: 'What does PCAP stand for?',
        options: [
          'Packet Capture Protocol',
          'Personal Computer Analysis Package',
          'Packet Capture Format',
          'Protocol Communications and Processing',
        ],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'Which layer of the OSI model is responsible for IP addressing?',
        options: [
          'Data Link Layer (Layer 2)',
          'Network Layer (Layer 3)',
          'Transport Layer (Layer 4)',
          'Application Layer (Layer 7)',
        ],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'What is the primary purpose of packet sniffing tools?',
        options: [
          'To modify network traffic',
          'To capture and analyze network traffic',
          'To block malicious packets',
          'To increase network speed',
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: 'Which protocol is used for secure web communication?',
        options: ['HTTP', 'FTP', 'HTTPS', 'Telnet'],
        correctAnswer: 2,
      },
      {
        id: 5,
        question: 'What information can be extracted from packet headers?',
        options: [
          'Only source IP address',
          'Only destination port',
          'Source/destination IPs, ports, protocols, and flags',
          'Only the payload content',
        ],
        correctAnswer: 2,
      },
    ],
  };

  const handleAnswerSelect = (questionId: number, optionIndex: number) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
  };

  const getScore = () => {
    let correct = 0;
    assignment.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / assignment.quiz.length) * 100);
  };

  return (
    <main className="min-h-screen bg-background cyber-grid">
      <Header />

      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto mb-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/assignments" className="hover:text-primary transition">Assignments</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{assignment.title}</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Code className="w-5 h-5 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase">{assignment.difficulty}</span>
                </div>
                <h1 className="text-4xl font-bold text-glow mb-2">{assignment.title}</h1>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary mb-2">{assignment.points}</div>
                <div className="text-sm text-muted-foreground">Points</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-border">
            <button
              onClick={() => setCurrentTab('description')}
              className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                currentTab === 'description'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setCurrentTab('quiz')}
              className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                currentTab === 'quiz'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Knowledge Check
            </button>
            <button
              onClick={() => setCurrentTab('feedback')}
              className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                currentTab === 'feedback'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              AI Feedback
            </button>
          </div>

          {/* Content */}
          {currentTab === 'description' && (
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <div className="bg-card border border-border rounded-xl p-8 glow-neon-blue mb-8">
                  <div className="text-foreground space-y-6">
                    {assignment.description.split('\n\n').map((paragraph, index) => {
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
                      } else if (paragraph.startsWith('1.')) {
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

                <div className="flex gap-4">
                  <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 glow-neon">
                    Submit Assignment
                  </Button>
                  <Link href="/assignments" className="flex-1">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
                      Back to Assignments
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Sidebar */}
              <div className="bg-card border border-border rounded-xl p-6 glow-neon-blue h-fit sticky top-24">
                <h3 className="font-bold text-foreground mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Assignment Info
                </h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Difficulty</div>
                    <div className="font-semibold text-foreground">{assignment.difficulty}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Points</div>
                    <div className="font-semibold text-foreground">{assignment.points}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Status</div>
                    <div className="font-semibold text-yellow-400 capitalize">{assignment.status}</div>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-muted-foreground text-xs">
                      Complete this assignment to earn points and demonstrate your understanding of the topic.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentTab === 'quiz' && (
            <div className="bg-card border border-border rounded-xl p-8 glow-neon-blue">
              {!quizSubmitted ? (
                <div className="max-w-2xl mx-auto">
                  <div className="mb-8">
                    <div className="text-sm text-muted-foreground mb-2">
                      Question {currentQuestion + 1} of {assignment.quiz.length}
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all"
                        style={{ width: `${((currentQuestion + 1) / assignment.quiz.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-foreground mb-8">
                    {assignment.quiz[currentQuestion].question}
                  </h2>

                  <div className="space-y-3 mb-8">
                    {assignment.quiz[currentQuestion].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(assignment.quiz[currentQuestion].id, index)}
                        className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                          quizAnswers[assignment.quiz[currentQuestion].id] === index
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            quizAnswers[assignment.quiz[currentQuestion].id] === index
                              ? 'border-primary bg-primary'
                              : 'border-border'
                          }`}>
                            {quizAnswers[assignment.quiz[currentQuestion].id] === index && (
                              <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                            )}
                          </div>
                          <span className="text-foreground">{option}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                      disabled={currentQuestion === 0}
                      className="flex-1 px-4 py-2 border border-border rounded-lg text-muted-foreground hover:text-foreground disabled:opacity-50"
                    >
                      Previous
                    </button>
                    {currentQuestion < assignment.quiz.length - 1 ? (
                      <button
                        onClick={() => setCurrentQuestion(Math.min(assignment.quiz.length - 1, currentQuestion + 1))}
                        className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
                      >
                        Next
                      </button>
                    ) : (
                      <Button
                        onClick={handleSubmitQuiz}
                        className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 glow-neon"
                      >
                        Submit Quiz
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="max-w-2xl mx-auto text-center">
                  <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-6" />
                  <h2 className="text-3xl font-bold text-foreground mb-2">Quiz Submitted!</h2>
                  <p className="text-2xl text-primary font-bold mb-4">Score: {getScore()}%</p>
                  <p className="text-muted-foreground mb-8">
                    Great effort! Review the questions below and read the AI feedback for improvement areas.
                  </p>

                  <div className="space-y-4 text-left mb-8 max-h-64 overflow-y-auto">
                    {assignment.quiz.map((q, idx) => (
                      <div
                        key={q.id}
                        className={`p-4 rounded-lg border ${
                          quizAnswers[q.id] === q.correctAnswer
                            ? 'bg-green-500/10 border-green-500/30'
                            : 'bg-red-500/10 border-red-500/30'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {quizAnswers[q.id] === q.correctAnswer ? (
                            <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-red-400 mt-1 flex-shrink-0"></div>
                          )}
                          <div className="text-left flex-1">
                            <p className="font-semibold text-foreground mb-2">{q.question}</p>
                            <p className="text-sm text-muted-foreground mb-1">
                              Your answer: {q.options[quizAnswers[q.id]]}
                            </p>
                            {quizAnswers[q.id] !== q.correctAnswer && (
                              <p className="text-sm text-green-400">
                                Correct answer: {q.options[q.correctAnswer]}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <Button
                      onClick={() => {
                        setQuizSubmitted(false);
                        setQuizAnswers({});
                        setCurrentQuestion(0);
                      }}
                      variant="outline"
                      className="flex-1 border-primary text-primary hover:bg-primary/10"
                    >
                      Retake Quiz
                    </Button>
                    <Button onClick={() => setCurrentTab('feedback')} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 glow-neon">
                      View AI Feedback
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {currentTab === 'feedback' && (
            <div className="bg-card border border-border rounded-xl p-8 glow-neon-blue">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-primary" />
                AI Feedback & Analysis
              </h2>

              <div className="space-y-8 max-w-3xl">
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Strengths</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>✓ Good understanding of packet structure and headers</li>
                    <li>✓ Correctly identified the purpose of packet analysis in security</li>
                    <li>✓ Demonstrated knowledge of common networking protocols</li>
                  </ul>
                </div>

                <div className="border-l-4 border-yellow-400 pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Areas for Improvement</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>○ Consider deeper exploration of encryption protocols</li>
                    <li>○ Practice identifying subtle security threats in packet data</li>
                    <li>○ Study port numbers and their security implications</li>
                  </ul>
                </div>

                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Recommendations</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>→ Review Lesson 3: Advanced Network Protocols</li>
                    <li>→ Complete supplementary assignment: Protocol Deep Dive</li>
                    <li>→ Practice with Wireshark on various network scenarios</li>
                  </ul>
                </div>

                <div className="bg-muted/50 p-6 rounded-lg">
                  <p className="text-foreground">
                    <strong>Next Steps:</strong> Your understanding is solid! Continue with the next assignment while reviewing the recommended lessons. You're on track to master network security fundamentals.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
