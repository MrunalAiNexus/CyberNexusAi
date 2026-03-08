'use client';

import Link from 'next/link';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Brain, 
  Zap, 
  Trophy, 
  Code, 
  Shield,
  Lock,
  Cpu,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: BookOpen,
      title: 'Comprehensive Lessons',
      description: 'Learn cybersecurity from basics to advanced with AI-generated content.',
    },
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Get personalized explanations and interactive Q&A with our Groq AI chatbot.',
    },
    {
      icon: Zap,
      title: 'Hands-on Assignments',
      description: 'Practice with real-world scenarios and get AI feedback on your solutions.',
    },
    {
      icon: Trophy,
      title: 'Certifications',
      description: 'Earn premium certificates to showcase your cybersecurity expertise.',
    },
    {
      icon: Code,
      title: 'Auto-Generated Quizzes',
      description: 'Test your knowledge with AI-generated quiz questions for each lesson.',
    },
    {
      icon: Cpu,
      title: 'Job Board',
      description: 'Discover cybersecurity job opportunities from top companies.',
    },
  ];

  const premiumBenefits = [
    'Unlimited access to advanced lessons',
    'AI assignment feedback and grading',
    'Priority support with AI chatbot',
    'Premium certificate generation',
    'Job board access',
    'Early access to new courses',
  ];

  return (
    <main className="min-h-screen bg-background cyber-grid">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background animations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Text */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-glow leading-tight">
                  Master Cybersecurity
                </h1>
                <p className="text-xl text-muted-foreground">
                  From basics to advanced. AI-powered learning with hands-on practice, real-time feedback, and professional certifications.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-neon text-lg h-12 px-8">
                    Start Learning Free
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 text-lg h-12 px-8">
                    Explore Features
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div>
                  <div className="font-bold text-foreground">1000+</div>
                  <div className="text-muted-foreground">Students Learning</div>
                </div>
                <div>
                  <div className="font-bold text-foreground">50+</div>
                  <div className="text-muted-foreground">Expert Lessons</div>
                </div>
                <div>
                  <div className="font-bold text-foreground">AI-Powered</div>
                  <div className="text-muted-foreground">Feedback</div>
                </div>
              </div>
            </div>

            {/* Right side - Visual */}
            <div className="relative hidden md:block">
              <div className="bg-card border border-border rounded-2xl p-8 glow-neon-blue">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/20 p-3 rounded-lg">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Network Security</h3>
                      <p className="text-sm text-muted-foreground">Learn firewalls, VPNs, and intrusion detection</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-secondary/20 p-3 rounded-lg">
                      <Lock className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Cryptography</h3>
                      <p className="text-sm text-muted-foreground">Master encryption and data protection</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-accent/20 p-3 rounded-lg">
                      <Cpu className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Ethical Hacking</h3>
                      <p className="text-sm text-muted-foreground">Learn penetration testing and vulnerability assessment</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Features Built for Success</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to master cybersecurity in one platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all hover:glow-neon group"
                >
                  <Icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Premium Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-2xl p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold">Go Premium</h2>
                <p className="text-lg text-muted-foreground">
                  Unlock unlimited access to all advanced lessons, real-time AI feedback, and professional certifications.
                </p>

                <div className="space-y-3">
                  {premiumBenefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>

                <Link href="/premium">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-neon text-lg h-12 px-8">
                    Get Premium Access
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 glow-neon-blue">
                <div className="text-center space-y-4">
                  <div className="text-5xl font-bold text-primary">₹299</div>
                  <div className="text-muted-foreground">per month</div>
                  <div className="border-t border-border pt-6 mt-6">
                    <p className="text-sm text-muted-foreground mb-4">Cancel anytime, no commitment required</p>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-neon">
                      Start Premium Trial
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students learning cybersecurity with AI-powered guidance and real-world practice.
          </p>
          <Link href="/signup">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-neon text-lg h-12 px-8">
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">CyberAcademy</h3>
              <p className="text-sm text-muted-foreground">Master cybersecurity from basics to advanced.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/lessons" className="hover:text-primary transition">Lessons</Link></li>
                <li><Link href="/assignments" className="hover:text-primary transition">Assignments</Link></li>
                <li><Link href="/premium" className="hover:text-primary transition">Premium</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://v0-mrunal-urankar-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">About</a></li>
                <li><a href="#contact" className="hover:text-primary transition">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <p className="text-sm text-muted-foreground">
                <a href="mailto:tc.mrunal@gmail.com" className="hover:text-primary transition">tc.mrunal@gmail.com</a>
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 CyberAcademy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
