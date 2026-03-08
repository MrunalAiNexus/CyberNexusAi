# CyberAcademy - AI-Powered Cybersecurity Learning Platform

A futuristic, full-stack cybersecurity education platform built with Next.js, Supabase, Groq AI, and Stripe. Learn cybersecurity from basics to advanced with AI-powered lessons, hands-on assignments, interactive Q&A, and real-world job opportunities.

## Features

- **Comprehensive Lessons**: Learn from 10+ structured lessons covering cybersecurity fundamentals to advanced topics
- **AI-Powered Learning**: 
  - AI-generated lesson content and explanations
  - Interactive Q&A chatbot powered by Groq for cybersecurity questions
  - Auto-generated quiz questions for each lesson
  - AI feedback on assignment submissions
- **Hands-on Assignments**: Real-world scenarios with auto-graded solutions
- **User Authentication**: Secure registration and login with Supabase Auth
- **Premium Subscription**: ₹299/month subscription powered by Stripe for access to advanced lessons and certificates
- **Digital Certificates**: Earn and view certificates to showcase expertise
- **Cybersecurity Job Board**: Discover job opportunities from top cybersecurity companies
- **Futuristic UI**: Dark theme with neon green, blue, and pink accents for a modern, tech-forward aesthetic

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI**: Groq API for LLM-powered features
- **Payments**: Stripe for subscription management
- **Deployment**: Vercel

## Prerequisites

Before running this project, ensure you have:

- Node.js 18+ and pnpm installed
- A Supabase account with a PostgreSQL database
- A Groq API key for AI features
- A Stripe account with API keys
- Environment variables properly configured

## Environment Variables

Create a `.env.local` file with the following:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Groq AI
GROQ_API_KEY=your_groq_api_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cyberacademy
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

4. Run database migrations:
```bash
pnpm run db:migrate
```

5. Seed the database with sample data:
```bash
pnpm run db:seed
```

6. Start the development server:
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/               # API routes for AI features and payments
│   ├── auth/              # Auth pages (login, signup)
│   ├── lessons/           # Lesson listing and detail pages
│   ├── assignments/       # Assignment pages with submissions
│   ├── jobs/              # Cybersecurity job board
│   ├── premium/           # Premium subscription page
│   ├── certificates/      # User certificates
│   ├── contact/           # Contact form
│   ├── chatbot/           # AI Q&A chatbot
│   └── page.tsx           # Landing page
├── components/
│   ├── auth/              # Auth components
│   ├── ui/                # shadcn/ui components
│   ├── header.tsx         # Navigation header
│   ├── footer.tsx         # Footer
│   └── protected-route.tsx # Protected route wrapper
├── lib/
│   ├── supabase.ts        # Supabase client
│   ├── stripe.ts          # Stripe utilities
│   ├── auth-context.tsx   # Auth context provider
│   └── utils.ts           # Utility functions
└── scripts/
    ├── 01-create-schema.sql  # Database schema
    └── 02-seed-data.sql      # Sample data
```

## Key Features in Detail

### Authentication
- Email/password registration and login
- Secure session management with Supabase Auth
- Protected routes for authenticated users

### AI Features
- **Lesson Explanations**: Get AI-generated explanations for complex topics
- **Assignment Feedback**: Receive AI-generated feedback on submitted work
- **Quiz Generation**: Auto-generated quiz questions based on lesson content
- **Q&A Chatbot**: Interactive chatbot for cybersecurity questions using Groq

### Premium System
- ₹299/month subscription via Stripe
- Access to advanced lessons (intermediate & advanced difficulty)
- Premium certificate generation
- Webhook handling for subscription management

### Learning Path
1. Basic cybersecurity fundamentals
2. Network security and protocols
3. Threat identification and prevention
4. Authentication and password security
5. Encryption and cryptography
6. Web application security
7. Penetration testing basics
8. Incident response and forensics
9. Cloud security
10. DevSecOps and secure development

## API Endpoints

- `POST /api/chat` - AI Q&A chatbot endpoint
- `POST /api/generate-lesson` - Generate lesson explanations
- `POST /api/generate-feedback` - Generate assignment feedback
- `POST /api/generate-quiz` - Generate quiz questions
- `POST /api/checkout` - Create Stripe checkout session
- `POST /api/webhooks/stripe` - Handle Stripe webhook events

## Deployment

Deploy to Vercel:

```bash
vercel deploy
```

Ensure all environment variables are set in Vercel's project settings.

## Contact

- Email: tc.mrunal@gmail.com
- Portfolio: https://v0-mrunal-urankar-portfolio.vercel.app/

## License

This project is proprietary and not open source.
