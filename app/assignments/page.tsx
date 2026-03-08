'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Code, Lock, Clock, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function AssignmentsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const assignments = [
    {
      id: 1,
      title: 'Network Packet Analysis',
      description: 'Analyze captured network packets and identify potential security threats.',
      category: 'hands-on',
      difficulty: 'Beginner',
      status: 'completed',
      dueDate: 'Completed',
      isPremium: false,
      points: 100,
    },
    {
      id: 2,
      title: 'Encryption Challenge',
      description: 'Implement a Caesar cipher and break a simple encryption.',
      category: 'coding',
      difficulty: 'Beginner',
      status: 'in-progress',
      dueDate: '2 days left',
      isPremium: false,
      points: 150,
    },
    {
      id: 3,
      title: 'Vulnerability Scanning',
      description: 'Use tools to scan a practice environment and report vulnerabilities.',
      category: 'hands-on',
      difficulty: 'Intermediate',
      status: 'pending',
      dueDate: '5 days left',
      isPremium: false,
      points: 200,
    },
    {
      id: 4,
      title: 'Web Application Penetration Test',
      description: 'Perform comprehensive penetration testing on a vulnerable web application.',
      category: 'hands-on',
      difficulty: 'Advanced',
      status: 'pending',
      dueDate: '10 days left',
      isPremium: true,
      points: 300,
    },
    {
      id: 5,
      title: 'Malware Analysis Report',
      description: 'Analyze malware behavior and write a detailed technical report.',
      category: 'analysis',
      difficulty: 'Advanced',
      status: 'pending',
      dueDate: '7 days left',
      isPremium: true,
      points: 250,
    },
    {
      id: 6,
      title: 'Security Protocol Implementation',
      description: 'Implement secure communication using cryptographic protocols.',
      category: 'coding',
      difficulty: 'Intermediate',
      status: 'pending',
      dueDate: '4 days left',
      isPremium: true,
      points: 200,
    },
  ];

  const categories = [
    { id: 'all', label: 'All Assignments' },
    { id: 'hands-on', label: 'Hands-On' },
    { id: 'coding', label: 'Coding' },
    { id: 'analysis', label: 'Analysis' },
  ];

  const filteredAssignments = selectedCategory === 'all'
    ? assignments
    : assignments.filter((assignment) => assignment.category === selectedCategory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400';
      case 'in-progress':
        return 'text-yellow-400';
      case 'pending':
        return 'text-blue-400';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'in-progress':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <main className="min-h-screen bg-background cyber-grid">
      <Header />

      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-glow mb-4">Assignments</h1>
            <p className="text-muted-foreground text-lg">
              Practice real-world cybersecurity scenarios with hands-on assignments
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-12">
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">{assignments.length}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-400">{assignments.filter(a => a.status === 'completed').length}</div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400">{assignments.filter(a => a.status === 'in-progress').length}</div>
              <div className="text-xs text-muted-foreground">In Progress</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-400">{assignments.filter(a => a.status === 'pending').length}</div>
              <div className="text-xs text-muted-foreground">Pending</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center col-span-2">
              <div className="text-2xl font-bold text-primary">
                {assignments.reduce((sum, a) => sum + a.points, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Total Points</div>
            </div>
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

          {/* Assignments List */}
          <div className="space-y-6 mb-12">
            {filteredAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all glow-neon-blue"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  {/* Left Section */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Code className="w-5 h-5 text-primary flex-shrink-0" />
                          <h3 className="text-xl font-semibold text-foreground">{assignment.title}</h3>
                          {assignment.isPremium && (
                            <Lock className="w-4 h-4 text-accent flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{assignment.description}</p>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="px-3 py-1 bg-muted rounded-full text-muted-foreground">
                        {assignment.difficulty}
                      </div>
                      <div className="px-3 py-1 bg-muted rounded-full text-muted-foreground">
                        {assignment.points} pts
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {assignment.dueDate}
                      </div>
                    </div>
                  </div>

                  {/* Right Section */}
                  <div className="flex flex-col items-end gap-4">
                    <div className={`flex items-center gap-2 font-semibold ${getStatusColor(assignment.status)}`}>
                      {getStatusIcon(assignment.status)}
                      <span className="capitalize">{assignment.status}</span>
                    </div>

                    {!assignment.isPremium || true && ( // Comment out the premium check for now to show all assignments
                      <Link href={`/assignments/${assignment.id}`}>
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-neon">
                          {assignment.status === 'completed' ? 'Review' : 'Start'}
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredAssignments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No assignments found in this category</p>
              <Button
                onClick={() => setSelectedCategory('all')}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                View All Assignments
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
