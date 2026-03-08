'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { BookOpen, Lock, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LessonsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const lessons = [
    {
      id: 1,
      title: 'Network Fundamentals',
      description: 'Learn the basics of computer networking, OSI model, and network protocols.',
      category: 'beginner',
      duration: '45 min',
      progress: 75,
      isPremium: false,
    },
    {
      id: 2,
      title: 'Cryptography Basics',
      description: 'Understand encryption, decryption, and key management principles.',
      category: 'beginner',
      duration: '60 min',
      progress: 45,
      isPremium: false,
    },
    {
      id: 3,
      title: 'Web Application Security',
      description: 'Learn about OWASP Top 10 vulnerabilities and how to prevent them.',
      category: 'intermediate',
      duration: '90 min',
      progress: 0,
      isPremium: false,
    },
    {
      id: 4,
      title: 'Advanced Penetration Testing',
      description: 'Master advanced techniques for security testing and vulnerability assessment.',
      category: 'advanced',
      duration: '120 min',
      progress: 0,
      isPremium: true,
    },
    {
      id: 5,
      title: 'Cloud Security Essentials',
      description: 'Secure your cloud infrastructure across AWS, Azure, and GCP platforms.',
      category: 'intermediate',
      duration: '75 min',
      progress: 0,
      isPremium: true,
    },
    {
      id: 6,
      title: 'Incident Response & Forensics',
      description: 'Learn how to respond to security incidents and conduct digital forensics.',
      category: 'advanced',
      duration: '110 min',
      progress: 0,
      isPremium: true,
    },
    {
      id: 7,
      title: 'Network Protocols Deep Dive',
      description: 'Understanding TCP/IP, DNS, HTTPS and their security implications.',
      category: 'intermediate',
      duration: '85 min',
      progress: 0,
      isPremium: false,
    },
    {
      id: 8,
      title: 'Zero Trust Architecture',
      description: 'Implement zero trust security model for modern enterprises.',
      category: 'advanced',
      duration: '100 min',
      progress: 0,
      isPremium: true,
    },
  ];

  const categories = [
    { id: 'all', label: 'All Lessons' },
    { id: 'beginner', label: 'Beginner' },
    { id: 'intermediate', label: 'Intermediate' },
    { id: 'advanced', label: 'Advanced' },
  ];

  const filteredLessons = selectedCategory === 'all'
    ? lessons
    : lessons.filter((lesson) => lesson.category === selectedCategory);

  return (
    <main className="min-h-screen bg-background cyber-grid">
      <Header />

      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-glow mb-4">Cybersecurity Lessons</h1>
            <p className="text-muted-foreground text-lg">
              Comprehensive lessons from basics to advanced level, with AI-powered content generation
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground glow-neon'
                    : 'bg-card border border-border text-muted-foreground hover:border-primary/50'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Lessons Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all group glow-neon-blue"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-xs font-semibold text-primary uppercase">
                        {lesson.category}
                      </span>
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition mb-2">
                      {lesson.title}
                    </h3>
                  </div>
                  {lesson.isPremium && (
                    <Lock className="w-5 h-5 text-accent flex-shrink-0" />
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4">{lesson.description}</p>

                {/* Metadata */}
                <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {lesson.duration}
                  </div>
                </div>

                {/* Progress Bar */}
                {lesson.progress > 0 && (
                  <div className="mb-4">
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all"
                        style={{ width: `${lesson.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{lesson.progress}% complete</p>
                  </div>
                )}

                {/* Action Button */}
                <Link href={`/lessons/${lesson.id}`}>
                  <Button
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-neon justify-between"
                    disabled={lesson.isPremium}
                  >
                    {lesson.progress > 0 ? 'Continue' : 'Start'}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>

                {lesson.isPremium && (
                  <p className="text-xs text-accent text-center mt-2">Premium content</p>
                )}
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredLessons.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No lessons found in this category</p>
              <Button
                onClick={() => setSelectedCategory('all')}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                View All Lessons
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
