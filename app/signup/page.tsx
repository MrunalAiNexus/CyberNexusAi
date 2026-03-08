import { SignupForm } from '@/components/auth/signup-form';
import { ShieldAlert } from 'lucide-react';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background cyber-grid flex flex-col items-center justify-center px-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ShieldAlert className="w-10 h-10 text-primary" />
            <h1 className="text-3xl font-bold text-glow">CyberAcademy</h1>
          </div>
          <p className="text-muted-foreground">Master Cybersecurity from Basics to Advanced</p>
        </div>

        {/* Form Container */}
        <div className="bg-card border border-border rounded-xl p-8 glow-neon-blue">
          <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>
          <SignupForm />
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          By signing up, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
