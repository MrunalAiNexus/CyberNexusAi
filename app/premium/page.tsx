'use client';

import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Zap, Trophy, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function PremiumPage() {
  const premiumFeatures = [
    { icon: Zap, title: 'Unlimited Advanced Lessons', description: 'Access all advanced courses without restrictions' },
    { icon: Trophy, title: 'Professional Certificate', description: 'Earn recognized certificates in cybersecurity' },
    { icon: Users, title: '24/7 AI Support', description: 'Get instant help from our AI assistant anytime' },
  ];

  const benefits = [
    'Unlimited access to all advanced lessons',
    'Real-time AI-powered assignment feedback',
    'Priority support with our AI assistant',
    'Download professional certificates',
    'Access to exclusive job board',
    'Early access to new courses',
    'Ad-free learning experience',
    'Offline lesson downloads',
    'Monthly progress reports',
    'Expert community access',
    'Exclusive webinars and workshops',
    'Lifetime course updates',
  ];

  const plans = [
    {
      name: 'Monthly',
      price: '₹299',
      period: '/month',
      description: 'Perfect for trying premium features',
      features: ['All premium features', 'Cancel anytime', '30-day money back guarantee'],
      highlighted: false,
    },
    {
      name: 'Quarterly',
      price: '₹799',
      period: '/3 months',
      description: 'Save 11% with quarterly billing',
      features: ['All premium features', '3-month commitment', 'Save 11%', '30-day money back guarantee'],
      highlighted: true,
    },
    {
      name: 'Annual',
      price: '₹2,999',
      period: '/year',
      description: 'Best value with annual commitment',
      features: ['All premium features', '12-month commitment', 'Save 17%', 'Lifetime access'],
      highlighted: false,
    },
  ];

  return (
    <main className="min-h-screen bg-background cyber-grid">
      <Header />

      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-glow mb-4">Go Premium</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Unlock unlimited access to advanced cybersecurity courses, AI-powered feedback, and professional certifications
            </p>
          </div>

          {/* Top Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {premiumFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-8 text-center glow-neon-blue hover:border-primary/50 transition"
                >
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>

          {/* Pricing Plans */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Simple Transparent Pricing</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`rounded-xl p-8 transition-all ${
                    plan.highlighted
                      ? 'bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary glow-neon scale-105 md:scale-110'
                      : 'bg-card border border-border glow-neon-blue hover:border-primary/50'
                  }`}
                >
                  {plan.highlighted && (
                    <div className="bg-primary text-primary-foreground text-center text-sm font-bold py-2 rounded-lg mb-4">
                      MOST POPULAR
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>

                  <Button
                    className={`w-full mb-6 ${
                      plan.highlighted
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90 glow-neon'
                        : 'bg-primary text-primary-foreground hover:bg-primary/90'
                    }`}
                  >
                    Choose Plan
                  </Button>

                  <div className="space-y-3 border-t border-border pt-6">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Benefits */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">What You Get</h2>
            <div className="bg-card border border-border rounded-xl p-12 glow-neon-blue">
              <div className="grid md:grid-cols-2 gap-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6 max-w-3xl mx-auto">
              {[
                {
                  q: 'Can I cancel my subscription anytime?',
                  a: 'Yes! You can cancel your premium subscription at any time without any penalties or extra charges.',
                },
                {
                  q: 'Is there a money-back guarantee?',
                  a: 'Absolutely. We offer a 30-day money-back guarantee if you\'re not satisfied with your premium membership.',
                },
                {
                  q: 'Do I get a certificate with premium?',
                  a: 'Yes, you can download professional certificates after completing courses. Premium members get enhanced certificates.',
                },
                {
                  q: 'Can I access premium content offline?',
                  a: 'Yes, premium members can download lessons for offline viewing on the mobile app.',
                },
              ].map((faq, index) => (
                <div key={index} className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-2 text-lg">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 border border-primary/30 rounded-2xl p-12 text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Start Your Premium Journey Today</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
              Join thousands of cybersecurity professionals who are advancing their careers with CyberAcademy Premium
            </p>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-neon text-lg h-12 px-8">
              Get Premium Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="text-center py-12 border-t border-border">
            <p className="text-muted-foreground mb-6">Trusted by cybersecurity professionals</p>
            <div className="flex justify-center items-center gap-8 flex-wrap">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">5000+</div>
                <div className="text-xs text-muted-foreground">Active Students</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4.9/5</div>
                <div className="text-xs text-muted-foreground">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-xs text-muted-foreground">Expert Lessons</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">99.9%</div>
                <div className="text-xs text-muted-foreground">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
