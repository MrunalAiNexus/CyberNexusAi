'use client'

import { useAuth } from '@/lib/auth-context'
import { createClient } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowRight, LogOut, Star, Award } from 'lucide-react'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [subscription, setSubscription] = useState<any>(null)
  const [stats, setStats] = useState({ lessons: 0, assignments: 0, certificates: 0 })

  useEffect(() => {
    if (!user) {
      router.push('/login')
    }
  }, [user, router])

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient()

      // Fetch subscription
      const { data: subData } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user?.id)
        .single()

      setSubscription(subData)

      // Fetch stats
      const { data: progressData } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', user?.id)

      const { data: certificateData } = await supabase
        .from('certificates')
        .select('*')
        .eq('user_id', user?.id)

      const lessons = new Set(progressData?.map(p => p.lesson_id)).size
      const assignments = progressData?.filter(p => p.assignment_completed).length || 0

      setStats({
        lessons,
        assignments,
        certificates: certificateData?.length || 0
      })
    }

    if (user?.id) {
      fetchData()
    }
  }, [user])

  const isPremium = subscription?.status === 'active'

  return (
    <div className="min-h-screen bg-background text-foreground cyber-grid">
      <div className="container mx-auto py-12 px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-glow mb-4">My Profile</h1>
          <p className="text-muted-foreground">Manage your account and learning progress</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile Card */}
          <div className="lg:col-span-2">
            <Card className="border border-border bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm text-muted-foreground">Email</label>
                  <p className="text-lg font-medium mt-2">{user?.email}</p>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Subscription Status</label>
                  <div className="mt-2 flex items-center gap-3">
                    {isPremium ? (
                      <>
                        <div className="w-3 h-3 rounded-full bg-primary animate-pulse-glow" />
                        <span className="text-lg font-medium text-primary">Premium Active</span>
                      </>
                    ) : (
                      <>
                        <div className="w-3 h-3 rounded-full bg-muted-foreground" />
                        <span className="text-lg font-medium text-muted-foreground">Free Plan</span>
                      </>
                    )}
                  </div>
                </div>

                {!isPremium && (
                  <Button
                    onClick={() => router.push('/premium')}
                    className="bg-gradient-to-r from-primary to-secondary text-primary-foreground w-full"
                  >
                    Upgrade to Premium <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <Card className="border border-border bg-card/50 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-primary">{stats.lessons}</p>
                  <p className="text-sm text-muted-foreground mt-2">Lessons Completed</p>
                </CardContent>
              </Card>

              <Card className="border border-border bg-card/50 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-secondary">{stats.assignments}</p>
                  <p className="text-sm text-muted-foreground mt-2">Assignments Done</p>
                </CardContent>
              </Card>

              <Card className="border border-border bg-card/50 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-accent">{stats.certificates}</p>
                  <p className="text-sm text-muted-foreground mt-2">Certificates</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Premium Benefits */}
            <Card className="border border-primary/30 bg-card/50 backdrop-blur glow-neon">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary" />
                  Premium Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>Advanced lessons & modules</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>AI-powered feedback</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>Certified courses</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>Priority support</span>
                </div>
              </CardContent>
            </Card>

            {/* Logout Button */}
            <Button
              onClick={logout}
              variant="outline"
              className="w-full border-destructive text-destructive hover:bg-destructive/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
