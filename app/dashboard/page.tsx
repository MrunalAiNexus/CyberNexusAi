'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { BookOpen, Zap, Trophy, Code, Target, Clock } from 'lucide-react';

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background cyber-grid pt-20">
        <Header />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <div className="inline-block animate-spin mb-4">
              <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full"></div>
            </div>
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  const recentLessons = [
    { id: 1, title: 'Network Fundamentals', progress: 75, category: 'Beginner' },
    { id: 2, title: 'Cryptography Basics', progress: 45, category: 'Beginner' },
    { id: 3, title: 'Web Application Security', progress: 0, category: 'Intermediate' },
  ];

  const quickStats = [
    { label: 'Lessons Completed', value: '12', icon: BookOpen },
    { label: 'Assignments Done', value: '8', icon: Code },
    { label: 'Current Streak', value: '7 days', icon: Clock },
    { label: 'Certificates Earned', value: '2', icon: Trophy },
  ];

  return (
    <main className="min-h-screen bg-background cyber-grid">
      <Header />

      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-glow mb-2">Welcome back, {user.user_metadata?.full_name || user.email}</h1>
            <p className="text-muted-foreground">Continue your cybersecurity learning journey</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {quickStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-6 glow-neon-blue hover:border-primary/50 transition-all"
                >
                  <Icon className="w-8 h-8 text-primary mb-3" />
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                </div>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Recent Lessons */}
            <div className="md:col-span-2 bg-card border border-border rounded-xl p-8 glow-neon-blue">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary" />
                Recent Lessons
              </h2>
              <div className="space-y-4">
                {recentLessons.map((lesson) => (
                  <div key={lesson.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-foreground">{lesson.title}</h3>
                        <p className="text-xs text-primary mt-1">{lesson.category}</p>
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">{lesson.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all"
                        style={{ width: `${lesson.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/lessons">
                <Button className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 glow-neon">
                  View All Lessons
                </Button>
              </Link>
            </div>

            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-xl p-8 glow-neon-blue">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Link href="/lessons">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10 justify-start">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Start Lesson
                  </Button>
                </Link>
                <Link href="/assignments">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10 justify-start">
                    <Code className="w-4 h-4 mr-2" />
                    View Assignments
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10 justify-start">
                    <Target className="w-4 h-4 mr-2" />
                    Job Opportunities
                  </Button>
                </Link>
                <Link href="/premium">
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    <Trophy className="w-4 h-4 mr-2" />
                    Go Premium
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Learning Paths */}
          <div className="bg-card border border-border rounded-xl p-8 glow-neon-blue mb-12">
            <h2 className="text-2xl font-bold mb-6">Learning Paths</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Beginner Track', lessons: 15, color: 'from-primary/20 to-primary/5' },
                { title: 'Intermediate Track', lessons: 20, color: 'from-secondary/20 to-secondary/5' },
                { title: 'Advanced Track', lessons: 25, color: 'from-accent/20 to-accent/5' },
              ].map((track, index) => (
                <div key={index} className={`bg-gradient-to-br ${track.color} border border-border rounded-lg p-6`}>
                  <h3 className="font-semibold text-foreground mb-2">{track.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{track.lessons} lessons</p>
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
                    Start Track
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
