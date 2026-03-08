'use client'

import { useAuth } from '@/lib/auth-context'
import { createClient } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Award, Download, Share2, ArrowRight } from 'lucide-react'

export default function CertificatesPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [certificates, setCertificates] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/login')
    }
  }, [user, router])

  useEffect(() => {
    const fetchCertificates = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('certificates')
        .select('*')
        .eq('user_id', user?.id)
        .order('issued_date', { ascending: false })

      setCertificates(data || [])
      setIsLoading(false)
    }

    if (user?.id) {
      fetchCertificates()
    }
  }, [user])

  return (
    <div className="min-h-screen bg-background text-foreground cyber-grid">
      <div className="container mx-auto py-12 px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-glow mb-4 flex items-center gap-3">
            <Award className="w-10 h-10 text-primary" />
            My Certificates
          </h1>
          <p className="text-muted-foreground">
            Showcase your achievements and certificates earned through CyberAcademy
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-pulse">
              <div className="w-12 h-12 bg-primary/20 rounded-full"></div>
            </div>
          </div>
        ) : certificates.length === 0 ? (
          <Card className="border border-dashed border-border bg-card/50 backdrop-blur">
            <CardContent className="p-12 text-center">
              <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h2 className="text-2xl font-semibold mb-2">No Certificates Yet</h2>
              <p className="text-muted-foreground mb-6">
                Complete courses and assignments to earn certificates
              </p>
              <Button
                onClick={() => router.push('/lessons')}
                className="bg-gradient-to-r from-primary to-secondary"
              >
                Start Learning <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((cert) => (
              <Card key={cert.id} className="border border-border bg-card/50 backdrop-blur glow-neon">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl text-primary">{cert.course_name}</CardTitle>
                      <CardDescription>
                        Issued on {new Date(cert.issued_date).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 p-4 rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground mb-1">Certificate ID</p>
                    <p className="font-mono text-sm break-all">{cert.certificate_id}</p>
                  </div>

                  {cert.verification_url && (
                    <div className="bg-muted/50 p-4 rounded-lg border border-border">
                      <p className="text-sm text-muted-foreground mb-2">Verification</p>
                      <a
                        href={cert.verification_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline text-sm break-all"
                      >
                        View Certificate →
                      </a>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        // Download functionality
                        const link = document.createElement('a')
                        link.href = `data:text/plain,${encodeURIComponent(JSON.stringify(cert, null, 2))}`
                        link.download = `${cert.course_name}-certificate.txt`
                        link.click()
                      }}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        navigator.share({
                          title: `${cert.course_name} Certificate`,
                          text: `I just earned a certificate in ${cert.course_name} from CyberAcademy!`,
                          url: window.location.href
                        })
                      }}
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
